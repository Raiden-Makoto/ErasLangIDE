# ErasLang (v13)
**Lyrical Logic. Integer Precision. No "Champagne Problems."**

ErasLang is a functional, esoteric programming language where low-level integer logic meets the discography of Taylor Swift. Insipired by ArnoldC. Transpiled using Python.

---

## Installation & Usage

1. **Install the package:**
   ```bash
   pip install -e .
   ```
2. **Write your Song:** Create a file with the `.eras` extension.
3. **Perform:**
   ```bash
   eraslang your_program.eras
   ```

---

## Language Foundations

### 1. The Setlist (Entry/Exit)

Every program must be contained within these bounds.

| Instruction | Description |
|------------|-------------|
| `ARE YOU READY FOR IT?` | Main entry point - starts `main()` function |
| `LONG LIVE` | Terminates the program |

### 2. The Blank Space (Variables)

ErasLang is strictly integer-based.

| Instruction | Description |
|------------|-------------|
| `BLANK SPACE [name]` | Declares a variable (defaults to 0) |
| `YOU BELONG WITH ME [value]` | Assigns a value to the last declared variable |
| `QUESTION...?` | Keyword for standard user input (must be an integer) |

**Global Constants:**
- `enchanted = 1` (True)
- `exile = 0` (False)
- `thirteen = 13`

---

## The "Shake It Off" Block (Math & Logic)

In ErasLang, you do not perform math inline. You must open a block to manipulate the Accumulator (`_acc`).

| Instruction | Logic | Description |
|------------|-------|-------------|
| `SHAKE IT OFF [var]` | `_acc = var` | Opens block and loads variable |
| `MINE [val]` | `_acc += val` | Add |
| `BACK TO DECEMBER [val]` | `_acc -= val` | Subtract |
| `ME! [val]` | `_acc AND val` | Logical AND |
| `THE 1 [val]` | `_acc OR val` | Logical OR |
| `LOOK WHAT YOU MADE ME DO [val]` | `NOT val` | Logical NOT (Prefix) |
| `STAY STAY STAY [val]` | `_acc == val` | Comparison (Equality) |
| `CALL IT WHAT YOU WANT [var]` | `var = _acc` | Saves result and closes block |

**Note:** `CALL IT WHAT YOU WANT` can be used with or without a variable name:
- **Without variable:** `CALL IT WHAT YOU WANT` - assigns result to the variable specified in `SHAKE IT OFF [var]`
- **With variable:** `CALL IT WHAT YOU WANT [var]` - assigns result to the specified variable (useful when you want a different variable name than the one used in `SHAKE IT OFF`)

---

## Control Flow

### If/Else (The Trouble)

| Instruction | Description |
|------------|-------------|
| `I KNEW YOU WERE TROUBLE [var]` | Begins an if block. Executes if var is non-zero (1) |
| `YOU'RE ON YOUR OWN, KID` | The else branch |
| `EXILE` | Ends the conditional block |

### While Loops (The Woods)

| Instruction | Description |
|------------|-------------|
| `IS IT OVER NOW? [var]` | Begins a while loop. Runs while var is non-zero |
| `OUT OF THE WOODS` | Returns to the start of the loop (end of loop block) |
| `WE ARE NEVER EVER GETTING BACK TOGETHER` | Break statement |

---

## Functions (The Vault)

Functions allow for modular performance logic.

| Instruction | Description |
|------------|-------------|
| `FROM THE VAULT [name]` | Defines a function |
| `THE STORY OF US [arg]` | Defines a parameter |
| `IMGONNAGETYOUBACK [val]` | Return value |
| `CLEAN` | Ends function definition |
| `PLAY [name]([args])` | Calls the function |

---

## Example Performances

### The Vault Security Check

```eras
DEAR JOHN: Logic: `result = (input == 1989)`
ARE YOU READY FOR IT?
    SPEAK NOW "ENTER THE VAULT CODE:"
    
    BLANK SPACE code
    YOU BELONG WITH ME QUESTION...?

    SHAKE IT OFF code
        YOU BELONG WITH ME code
        STAY STAY STAY 1989
    CALL IT WHAT YOU WANT

    I KNEW YOU WERE TROUBLE code
        SPEAK NOW "Vault Opened. Welcome to the Era."
    YOU'RE ON YOUR OWN, KID
        SPEAK NOW "Wrong code. You're on your own, kid."
    EXILE
LONG LIVE
```

### Function with Math Block (Using CALL IT WHAT YOU WANT with variable name)

```eras
DEAR JOHN: This performance adds two user-provided numbers.
ARE YOU READY FOR IT?
    FROM THE VAULT add_two
        THE STORY OF US first_num
        THE STORY OF US second_num
        
        SHAKE IT OFF first_num
            MINE second_num
        CALL IT WHAT YOU WANT result
        
        IMGONNAGETYOUBACK result
    CLEAN

    BLANK SPACE x
    YOU BELONG WITH ME QUESTION...?
    
    BLANK SPACE y
    YOU BELONG WITH ME QUESTION...?

    BLANK SPACE final_score
    YOU BELONG WITH ME PLAY add_two(x, y)
    
    SPEAK NOW final_score
LONG LIVE
```

**Note:** In this example, `CALL IT WHAT YOU WANT result` assigns the accumulator value to `result` instead of `first_num` (the variable from `SHAKE IT OFF`). This is useful when you want to use a different variable name for the result.

---

## Syntax Rules

| Rule | Description |
|------|-------------|
| **Case Sensitivity** | Lyrics must match the capitalization exactly |
| **One Per Line** | Each instruction must occupy its own line |
| **No Arrays** | ErasLang does not support lists or arrays |
| **Strict Integers** | Floats or strings (outside of `SPEAK NOW`) will cause an error |
| **Comments** | Use `DEAR JOHN` followed by your comment text |

---

## Additional Instructions

| Instruction | Description |
|------------|-------------|
| `SPEAK NOW [value]` | Prints output to console |
| `LET'S GO BATTLE [val]` | Comparison operator (`>`) |
