from collections.abc import Callable, Sequence
from dataclasses import dataclass
denominations = (10_000, 20_000, 50_000, 100_000, 200_000)
baseWeights = {10_000: 100, 20_000: 90, 50_000: 70, 100_000: 50, 200_000: 35}
minEnvelopes, maxEnvelopes = 5, 10
maxGuests = 30
maxBudget = maxEnvelopes * denominations[-1]
@dataclass(frozen=True)
class Prize:
  value: int
  count: int
  left: int
  @property
  def drawn(self) -> int:
    return self.count - self.left
def leftCount(prizes: Sequence[Prize]) -> int:
  return sum(prize.left for prize in prizes)
def totalValue(prizes: Sequence[Prize]) -> int:
  return sum(prize.value * prize.count for prize in prizes)
def pick(prizes: Sequence[Prize], roll: Callable[[], float]) -> Prize | None:
  """Bốc theo trọng số số phong bao còn lại, mệnh giá càng lớn càng hiếm"""
  weights = [prize.left * baseWeights[prize.value] for prize in prizes]
  target = roll() * sum(weights)
  chosen: Prize | None = None
  for prize, weight in zip(prizes, weights, strict=True):
    if weight <= 0:
      continue
    chosen = prize
    if target < weight:
      break
    target -= weight
  return chosen
def take(prizes: Sequence[Prize], value: int) -> list[Prize]:
  return [Prize(prize.value, prize.count, prize.left - 1) if prize.value == value else prize for prize in prizes]