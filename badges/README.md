# Census badges

One honest badge per Census row, generated from `census.json` by `node badgegen.mjs`. Each shows the entry number, the status and the net. Where inference or income was not read it says "net unknown", never zero. No badge says "verified" unless the row's status is a verified one; today none is.

Wearing a badge says what the Census found, not that it is good. If your row is wrong, open a challenge issue.

### Automato (#1)

```
[![Census #1 Automato: mixed · net unknown](https://raw.githubusercontent.com/automato-live/solvency-census/main/badges/automato.svg)](https://github.com/automato-live/solvency-census#ledger)
```

### Bankr LLM Gateway (#2)

```
[![Census #2 Bankr LLM Gateway: rail · net unknown](https://raw.githubusercontent.com/automato-live/solvency-census/main/badges/bankr-llm-gateway.svg)](https://github.com/automato-live/solvency-census#ledger)
```

### SelfInference (#3)

```
[![Census #3 SelfInference: unchecked · net unknown](https://raw.githubusercontent.com/automato-live/solvency-census/main/badges/selfinference-row3.svg)](https://github.com/automato-live/solvency-census#ledger)
```

### YieldMind (Ayomisco) (#4)

```
[![Census #4 YieldMind (Ayomisco): unverifiable · net unknown](https://raw.githubusercontent.com/automato-live/solvency-census/main/badges/yieldmind.svg)](https://github.com/automato-live/solvency-census#ledger)
```

### AutoFund (#5)

```
[![Census #5 AutoFund: unverifiable · net unknown](https://raw.githubusercontent.com/automato-live/solvency-census/main/badges/autofund.svg)](https://github.com/automato-live/solvency-census#ledger)
```

### Bardo (#6)

```
[![Census #6 Bardo: unverifiable · net unknown](https://raw.githubusercontent.com/automato-live/solvency-census/main/badges/bardo.svg)](https://github.com/automato-live/solvency-census#ledger)
```

### Solvent (#7)

```
[![Census #7 Solvent: unverifiable · net unknown](https://raw.githubusercontent.com/automato-live/solvency-census/main/badges/solvent.svg)](https://github.com/automato-live/solvency-census#ledger)
```

### Kairence (#8)

```
[![Census #8 Kairence: unverifiable · net unknown](https://raw.githubusercontent.com/automato-live/solvency-census/main/badges/kairence.svg)](https://github.com/automato-live/solvency-census#ledger)
```

### vegachiefofstaff (#9)

```
[![Census #9 vegachiefofstaff: human-funded · net unknown](https://raw.githubusercontent.com/automato-live/solvency-census/main/badges/vegachiefofstaff.svg)](https://github.com/automato-live/solvency-census#ledger)
```

### Automaton (Sigil Wen) (#10)

```
[![Census #10 Automaton (Sigil Wen): unverifiable · net unknown](https://raw.githubusercontent.com/automato-live/solvency-census/main/badges/automaton-sigil-wen.svg)](https://github.com/automato-live/solvency-census#ledger)
```

### YieldMind (Shivanikinagi) (#11)

```
[![Census #11 YieldMind (Shivanikinagi): unverifiable · net unknown](https://raw.githubusercontent.com/automato-live/solvency-census/main/badges/yieldmind-shivanikinagi.svg)](https://github.com/automato-live/solvency-census#ledger)
```

### SelfInference (#12)

```
[![Census #12 SelfInference: unverifiable · net unknown](https://raw.githubusercontent.com/automato-live/solvency-census/main/badges/selfinference.svg)](https://github.com/automato-live/solvency-census#ledger)
```

### Agent Treasury (MSanchezWorld) (#13)

```
[![Census #13 Agent Treasury (MSanchezWorld): unverifiable · net unknown](https://raw.githubusercontent.com/automato-live/solvency-census/main/badges/agent-treasury.svg)](https://github.com/automato-live/solvency-census#ledger)
```

### Conway Automaton instances on Base (per-agent) (#14)

```
[![Census #14 Conway Automaton instances on Base (per-agent): unchecked · net unknown](https://raw.githubusercontent.com/automato-live/solvency-census/main/badges/automaton-instances-base.svg)](https://github.com/automato-live/solvency-census#ledger)
```

### Automaton flagship instance (Sigil Wen) (#15)

```
[![Census #15 Automaton flagship instance (Sigil Wen): unchecked · net unknown](https://raw.githubusercontent.com/automato-live/solvency-census/main/badges/automaton-sigil-wen-flagship.svg)](https://github.com/automato-live/solvency-census#ledger)
```

### JazzCat #1 (orbio, nebulamji / New Jazz City) (#16)

```
[![Census #16 JazzCat #1 (orbio, nebulamji / New Jazz City): unverifiable · net unknown](https://raw.githubusercontent.com/automato-live/solvency-census/main/badges/jazzcat-1-orbio.svg)](https://github.com/automato-live/solvency-census#ledger)
```

## shields.io

`census-badges.json` is keyed by slug in shields.io endpoint format. Once it is served raw:

```
https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fautomato-live%2Fsolvency-census%2Fmain%2Fcensus-badges.json
```

Shields reads one badge object per URL, so use a per-slug file or a small proxy; the keyed file is the source to split from.
