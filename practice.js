/*
1. Goblin Bank Account

You start with some gold. You then process a list of transactions (integers).
Positive = you find coins, negative = someone steals coins.
AFTER each transaction, if your balance is odd, a goblin immediately taxes 1 extra coin — but only if your balance > 0.

Return the final balance (the goblin never pushes you further below your current negative; if you have 0 or less, it can't take more).

Examples:
goblinGold(10, [ +3, -4, +10 ]) -> 18
  Steps: 10+3=13 (odd -> goblin -1 =12), 12-4=8 (even), 8+10=18 (even)
goblinGold(1, [ -1, +2 ]) -> 2
  Steps: 1-1=0 (even), 0+2=2 (even)
goblinGold(5, [ -2, -2, -1 ]) -> -1
  Steps: 5-2=3 (odd -> goblin -1 =2), 2-2=0 (even), 0-1=-1 (odd but ≤0 so no tax) => final -1.
*/

function goblinGold(start, transactions) {
  // your code here
}

/*
2. Pirate Parrot Cleaner

Given a message string, make it easier to read:
1) Collapse any run of '!' into a single '!' (e.g., "!!" -> "!").
2) Remove any space that appears directly before '.', ',', '!', or '?'.
3) Do NOT remove spaces after punctuation.

Return the cleaned string.

Examples:
parrotClean("Arrr!!  Treasure ,  now!!!") -> "Arrr! Treasure, now!"
parrotClean("Hello  , world !!  ") -> "Hello, world!  "
parrotClean("No shouting!!! Please !") -> "No shouting! Please!"
*/
function parrotClean(message) {
  // your code here
}

/* 
3. Space Café Bill

You are given an array of items ordered by an astronaut:
- "coffee" costs 3
- "tea" costs 2
- "cookie" costs 4
If an item is exactly "refill", it costs half of the price of the MOST RECENT drink ("coffee" or "tea") rounded DOWN.
If there was no previous drink, "refill" costs 0.

Return the total price.

Examples:
spaceCafe(["coffee", "cookie", "refill", "tea"]) -> 3 + 4 + 1 + 2 = 10
spaceCafe(["tea", "refill", "refill"]) -> 2 + 1 + 1 = 4
spaceCafe(["cookie", "refill"]) -> 4 + 0 = 4
*/
function spaceCafe(items) {
  // your code here
}

/* 
4. Knight Training Ladder

You have a training goal of 'target' reps. You get a list of daily 'reps'.
Return how many days it takes to reach or exceed the target.
If the total never reaches the target, return -1.

Examples:
knightLadder(14, [3,4,5,2]) -> 4     (3+4+5+2 = 14)
knightLadder(10, [3,4,5,2]) -> 3     (3+4+5 = 12 ≥ 10)
knightLadder(7,  [2,2,2])   -> -1    (2+2+2 = 6 < 7)
*/

function knightLadder(target, reps) {
  // your code here
}

/* 
5. Mermaid Phone Number Scrubber

Given a string that may contain digits and other characters (seaweed…), extract all digits.
- If there are 11 digits and the first is '1', drop that leading '1'.
- If the final count is exactly 10 digits, return them as a string.
- Otherwise, return "Invalid".

Examples:
mermaidNumber("(1) 234-567-8901") -> "2345678901"
mermaidNumber("call-234.567.8901-now") -> "2345678901"
mermaidNumber("++ 23-45") -> "Invalid"
*/
function mermaidNumber(raw) {
  // your code here
}

/* 
6. Dragon Egg Sorting (Stable Evens First)

You get an array of small egg sizes as integers (0..9).
Return a NEW array where all even numbers come first, then all odd numbers,
while preserving the original relative order within the evens and within the odds.

Do NOT use built-in sort; do it with loops.

Examples:
dragonEggs([5,2,4,7,6,1]) -> [2,4,6,5,7,1]
dragonEggs([1,3,5])       -> [1,3,5]
dragonEggs([2,2,2,1])     -> [2,2,2,1]
*/
function dragonEggs(arr) {
  // your code here
}

/* 
7. Wizard's Vowel Counter (with Y-maybe)

Count vowels in a string: a, e, i, o, u (both cases). 
The letter 'y' (or 'Y') counts as a vowel ONLY if the previous character is an English letter that is NOT a vowel.
(If 'y' is at index 0, it does NOT count.)

Return the total count.

Examples:
wizardVowels("mystery") -> 3
  Explanation: 'e' is a vowel; 'y' after 't' counts; last 'y' after 'r' counts.
wizardVowels("You") -> 2
  'Y' at start doesn't count; 'o' and 'u' count.
wizardVowels("slyly") -> 3
  'y' after 'l' counts, 'y' after 'l' counts again, plus no other vowels.
*/

function wizardVowels(text) {
  // your code here
}

/*
8. Hamster Race Pace Checker

Given an array of lap times in seconds, find the FIRST index i (1..n-1) where lap i
is at least 3 seconds FASTER than lap i-1.
Return that index (0-based), or -1 if it never happens.

Examples:
hamsterPace([60,56,57,50]) -> 1   (56 is 4 faster than 60)
hamsterPace([70,69,67])    -> -1  (differences: 1, then 2; never ≥3 between neighbors)
hamsterPace([40,39,35])    -> 2   (39 is 1 faster; 35 is 4 faster than 39)
*/

function hamsterPace(laps) {
  // your code here
}

/*
9. Time-Travel Clock

Given hour h (0..23), minute m (0..59), and delta (minutes, can be negative),
add delta minutes to the time and return a string "HH:MM" in 24-hour format.

You must handle wrapping across days and negative deltas.

Examples:
timeTravel(23, 50, 20)  -> "00:10"
timeTravel(0, 5, -10)   -> "23:55"
timeTravel(12, 0, 1441) -> "12:01"
*/
function timeTravel(h, m, delta) {
  // your code here
}

/* 
10. Zombie Dice Tally

Given a string of symbols from a zombie mini-game:
- 'G' (brains) gives +1 point,
- 'B' (bite) gives -2 points,
- 'R' (run) gives 0 points.
Process the string from left to right. 
If the TOTAL number of 'B' symbols you have SEEN reaches 3 or more, stop immediately and return the score so far (do not process further).

Return the final score.

Examples:
zombieTally("GGBRG") -> +1 +1 -2 +0 +1 = +1
zombieTally("GBBBG") -> +1 -2 -2 -2 (3 bites reached here, stop) => -5
zombieTally("RRRGGG") -> 0 + 1 + 1 + 1 = 3
*/
function zombieTally(stream) {
  // your code here
}
