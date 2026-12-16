from typing import Any
def mergePatch(target: Any, patch: Any) -> Any:
  if not isinstance(patch, dict):
    return patch
  result = dict(target) if isinstance(target, dict) else {}
  for key, value in patch.items():
    if value is None:
      result[key] = [] if isinstance(result.get(key), list) else None
    else:
      result[key] = mergePatch(result.get(key), value)
  return result