from dataclasses import dataclass
from functools import lru_cache
from datetime import date
import math
timezoneHours = 7
canNames = ("Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý")
chiNames = ("Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi")
synodicMonth = 29.530588853
newMoonEpoch = 2415021.076998695
degToRad = math.pi / 180
ordinalToJd = 1721425
@dataclass(frozen=True, slots=True)
class LunarDate:
  day: int
  month: int
  year: int
  isLeapMonth: bool
  yearName: str
def yearName(lunarYear: int) -> str:
  return f"{canNames[(lunarYear + 6) % 10]} {chiNames[(lunarYear + 8) % 12]}"
def jdFromDate(day: int, month: int, year: int) -> int:
  a = (14 - month) // 12
  y = year + 4800 - a
  m = month + 12 * a - 3
  return day + (153 * m + 2) // 5 + 365 * y + y // 4 - y // 100 + y // 400 - 32045
def newMoon(k: int) -> float:
  t = k / 1236.85
  t2 = t * t
  t3 = t2 * t
  jd = 2415020.75933 + 29.53058868 * k + 0.0001178 * t2 - 0.000000155 * t3
  jd += 0.00033 * math.sin((166.56 + 132.87 * t - 0.009173 * t2) * degToRad)
  m = (359.2242 + 29.10535608 * k - 0.0000333 * t2 - 0.00000347 * t3) * degToRad
  mpr = (306.0253 + 385.81691806 * k + 0.0107306 * t2 + 0.00001236 * t3) * degToRad
  f = (21.2964 + 390.67050646 * k - 0.0016528 * t2 - 0.00000239 * t3) * degToRad
  correction = (
    (0.1734 - 0.000393 * t) * math.sin(m)
    + 0.0021 * math.sin(2 * m)
    - 0.4068 * math.sin(mpr)
    + 0.0161 * math.sin(2 * mpr)
    - 0.0004 * math.sin(3 * mpr)
    + 0.0104 * math.sin(2 * f)
    - 0.0051 * math.sin(m + mpr)
    - 0.0074 * math.sin(m - mpr)
    + 0.0004 * math.sin(2 * f + m)
    - 0.0004 * math.sin(2 * f - m)
    - 0.0006 * math.sin(2 * f + mpr)
    + 0.0010 * math.sin(2 * f - mpr)
    + 0.0005 * math.sin(2 * mpr + m)
  )
  if t < -11:
    deltaT = 0.001 + 0.000839 * t + 0.0002261 * t2 - 0.00000845 * t3 - 0.000000081 * t * t3
  else:
    deltaT = -0.000278 + 0.000265 * t + 0.000262 * t2
  return jd + correction - deltaT
def newMoonDay(k: int) -> int:
  return math.floor(newMoon(k) + 0.5 + timezoneHours / 24)
def sunLongitudeSector(jd: int) -> int:
  t = (jd - 0.5 - timezoneHours / 24 - 2451545.0) / 36525
  t2 = t * t
  m = (357.52910 + 35999.05030 * t - 0.0001559 * t2 - 0.00000048 * t * t2) * degToRad
  l0 = 280.46645 + 36000.76983 * t + 0.0003032 * t2
  dl = (
    (1.914600 - 0.004817 * t - 0.000014 * t2) * math.sin(m)
    + (0.019993 - 0.000101 * t) * math.sin(2 * m)
    + 0.000290 * math.sin(3 * m)
  )
  longitude = ((l0 + dl) * degToRad) % (2 * math.pi)
  return min(math.floor(longitude / math.pi * 6), 11)
def monthStartIndex(jd: int) -> int:
  k = math.floor((jd - newMoonEpoch) / synodicMonth)
  while newMoonDay(k) > jd:
    k -= 1
  while newMoonDay(k + 1) <= jd:
    k += 1
  return k
@lru_cache(maxsize=512)
def elevenMonthStart(year: int) -> int:
  k = monthStartIndex(jdFromDate(31, 12, year))
  start = newMoonDay(k)
  if sunLongitudeSector(start) >= 9:
    start = newMoonDay(k - 1)
  return start
@lru_cache(maxsize=512)
def leapMonthOffset(monthElevenStart: int) -> int:
  k = math.floor((monthElevenStart - newMoonEpoch) / synodicMonth + 0.5)
  offset = 1
  sector = sunLongitudeSector(newMoonDay(k + offset))
  while True:
    previous = sector
    offset += 1
    sector = sunLongitudeSector(newMoonDay(k + offset))
    if sector == previous or offset >= 14:
      return offset - 1
def toLunar(solar: date) -> LunarDate:
  jd = solar.toordinal() + ordinalToJd
  monthStart = newMoonDay(monthStartIndex(jd))
  year = solar.year
  a11 = elevenMonthStart(year)
  if a11 >= monthStart:
    lunarYear = year
    b11 = a11
    a11 = elevenMonthStart(year - 1)
  else:
    lunarYear = year + 1
    b11 = elevenMonthStart(year + 1)
  diff = (monthStart - a11) // 29
  month = diff + 11
  isLeapMonth = False
  if b11 - a11 > 365:
    leapOffset = leapMonthOffset(a11)
    if diff >= leapOffset:
      month = diff + 10
      isLeapMonth = diff == leapOffset
  if month > 12:
    month -= 12
  if month >= 11 and diff < 4:
    lunarYear -= 1
  return LunarDate(
    day=jd - monthStart + 1,
    month=month,
    year=lunarYear,
    isLeapMonth=isLeapMonth,
    yearName=yearName(lunarYear),
  )