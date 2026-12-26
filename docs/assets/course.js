/* course.js — the 45-day map shown on the home page.
 * When a day is built: set ready:true and items:<number of trackable sections on that page>. */
window.COURSE = {
  modules: [
    { n: 1, title: 'Programming ki neev' },
    { n: 2, title: 'Recursion aur Backtracking' },
    { n: 3, title: 'Time & Space, Sorting' },
    { n: 4, title: 'Dynamic Programming' },
    { n: 5, title: 'Stacks aur Queues' },
    { n: 6, title: 'Linked Lists' },
    { n: 7, title: 'Generic Trees' },
    { n: 8, title: 'Binary Trees aur BST' },
    { n: 9, title: 'HashMap aur Heap' },
    { n: 10, title: 'Graphs' },
    { n: 11, title: 'Final revision' }
  ],
  days: [
    { n: 1, m: 1, ready: true, items: 13, title: 'Pehla program se loops tak', topics: 'Output, Print Z, variables, if-else, Grading System, loops, input, Is Prime, Primes till N, Fibonacci' },
    { n: 2, m: 1, ready: true, items: 12, title: 'Digits ke saath khel', topics: 'Count digits, Digits of a number, Reverse, Inverse, Rotate, GCD & LCM, Prime factorization, Pythagorean triplet, Benjamin Bulbs' },
    { n: 3, m: 1, ready: true, items: 23, title: 'Patterns 1 se 20', topics: 'Rows, spaces aur stars ka hisaab. Saare 20 patterns.' },
    { n: 4, m: 1, ready: true, items: 12, title: 'Functions aur Number System', topics: 'Functions, Digit Frequency, Decimal to any base, Any base to decimal, Any base to any base, Any base add / subtract / multiply' },
    { n: 5, m: 1, ready: true, items: 12, title: 'Arrays: shuruaat', topics: 'Arrays aur memory, Span, Find element, Bar chart, Sum of two arrays, Difference of two arrays, Reverse, Rotate, Inverse' },
    { n: 6, m: 1, ready: true, items: 10, title: 'Subarrays, Binary Search, 2-D Arrays', topics: 'Subarrays, Subsets, Binary search, Ceil & Floor, First & Last index, 2-D arrays, Matrix multiplication, Wave traversal' },
    { n: 7, m: 1, ready: true, items: 10, title: '2-D Arrays ke sawaal', topics: 'Spiral, Exit point, Rotate by 90, Shell rotate, Diagonal traversal, Saddle point, Search in sorted 2-D array' },
    { n: 8, m: 1, title: 'Strings aur Vectors', topics: 'std::string, string banana, vector, Palindromic substrings, String compression, Toggle case, ASCII difference, Permutations (iterative), Remove primes. Checkpoint.' },

    { n: 9, m: 2, title: 'Recursion kaise kaam karta hai', topics: 'Print decreasing, Print increasing, Dec-Inc, Factorial, Power (linear), Power (log), Zig-zag, Tower of Hanoi' },
    { n: 10, m: 2, title: 'Recursion in Arrays', topics: 'Display array, Display reverse, Max of array, First index, Last index, All indices' },
    { n: 11, m: 2, title: 'Recursion jo list lautata hai', topics: 'Get subsequence, Get keypad combinations, Get stair paths, Get maze paths, Get maze paths with jumps' },
    { n: 12, m: 2, title: 'Recursion on the way up', topics: 'Print subsequence, Print KPC, Print stair paths, Print maze paths, Maze paths with jumps, Permutations, Encodings' },
    { n: 13, m: 2, title: 'Backtracking', topics: 'Flood fill, Target sum subsets, N Queens, Knight\u2019s tour. Checkpoint.' },

    { n: 14, m: 3, title: 'Big-O aur pehle sorts', topics: 'Time & space naapna, Bubble sort, Selection sort, Insertion sort, Merge two sorted arrays, Merge sort' },
    { n: 15, m: 3, title: 'Partition aur Quick Sort', topics: 'Partition an array, Sort 01, Sort 012, Quick sort, Quick select' },
    { n: 16, m: 3, title: 'Count, Radix aur search tricks', topics: 'Count sort, Radix sort, Sort dates, Target sum pair, Pivot of sorted rotated array. Checkpoint.' },

    { n: 17, m: 4, title: 'DP ki shuruaat', topics: 'Fibonacci (memoization, tabulation), Climb stairs, Climb stairs with jumps, Climb stairs with minimum moves' },
    { n: 18, m: 4, title: 'Grid DP aur Subset Sum', topics: 'Min cost path, Goldmine, Target sum subsets (DP)' },
    { n: 19, m: 4, title: 'Coin Change aur Knapsack', topics: 'Coin change combinations, Coin change permutations, 322 vs 518, 0-1 Knapsack, Unbounded knapsack' },
    { n: 20, m: 4, title: 'Include / Exclude wale sawaal', topics: 'Count binary strings, Arrange buildings, Count encodings, Count a+b+c+ subsequences, Max sum non-adjacent' },
    { n: 21, m: 4, title: 'Paint, Tiling, Pairing', topics: 'Paint house, Paint house many colours, Paint fence, Tiling 2\u00D71, Tiling M\u00D71, Friends pairing, Partition into subsets' },
    { n: 22, m: 4, title: 'Buy & Sell Stocks (saare 6)', topics: 'One transaction, Infinite, Transaction fee, Cooldown, Two transactions, K transactions. Checkpoint.' },

    { n: 23, m: 5, title: 'Stack aur brackets', topics: 'Stack kya hai, Duplicate brackets, Balanced brackets, Next greater element (2 tareeke), Stock span' },
    { n: 24, m: 5, title: 'Stack ke mushkil sawaal', topics: 'Largest area histogram, Sliding window maximum, Celebrity problem, Merge overlapping intervals, Smallest number following pattern' },
    { n: 25, m: 5, title: 'Infix, Prefix, Postfix', topics: 'Infix evaluation, Infix conversions, Postfix evaluation & conversions, Prefix evaluation & conversions' },
    { n: 26, m: 5, title: 'Classes aur apna Stack', topics: 'Classes & objects, Swap games 1-3, Constructors & this, Normal stack, Dynamic stack, Min stack 1, Min stack 2' },
    { n: 27, m: 5, title: 'Queue aur Adapters', topics: 'Queue kya hai, Normal queue, Dynamic queue, Queue to stack (2), Stack to queue (2), Two stacks in an array. Checkpoint.' },

    { n: 28, m: 6, title: 'Linked List banao', topics: 'Node aur data members, Add last, Display, Size, Remove first, Get, Add first, Add at index, Remove last, Remove at index' },
    { n: 29, m: 6, title: 'Reverse, Middle, Merge', topics: 'Reverse (data, pointer), LL to stack / queue adapter, Kth from end, Middle, Merge two sorted, Merge sort, Remove duplicates, Odd-even' },
    { n: 30, m: 6, title: 'Linked List + Recursion', topics: 'K reverse, Display reverse, Reverse pointer / data (recursive), Palindrome, Fold, Add two lists, Intersection. Checkpoint.' },

    { n: 31, m: 7, title: 'Generic Tree banao aur ghoomo', topics: 'Constructor, Display, Size, Max, Height, Traversals, Level order, Linewise, Zig-zag, More approaches' },
    { n: 32, m: 7, title: 'Tree ko badlo aur compare karo', topics: 'Mirror, Remove leaves, Linearize (2), Find, Node to root path, LCA, Distance between nodes, Similar, Mirror shape, Symmetric' },
    { n: 33, m: 7, title: 'Travel and change', topics: 'Multisolver, Predecessor & successor, Ceil & floor, Kth largest, Max subtree sum, Diameter, Iterative pre/post, Iterators. Checkpoint.' },

    { n: 34, m: 8, title: 'Binary Tree banao aur ghoomo', topics: 'Constructor, Display, Size / Sum / Max / Height, Traversals, Level order, Iterative traversals, Node to root path' },
    { n: 35, m: 8, title: 'K levels aur cloning', topics: 'K levels down, Nodes k far, Path to leaf in range, Left cloned tree, Transform back, Single child nodes, Remove leaves' },
    { n: 36, m: 8, title: 'Pair return wale sawaal', topics: 'Diameter, Tilt, Is BST, Is balanced, Largest BST subtree' },
    { n: 37, m: 8, title: 'Binary Search Tree', topics: 'Constructor, Size / Sum / Max / Min / Find, Add, Remove, Replace sum of larger, LCA, Print in range, Target sum pair (3 tareeke). Checkpoint.' },

    { n: 38, m: 9, title: 'HashMap', topics: 'unordered_map, Highest frequency character, Get common elements 1 & 2, Longest consecutive sequence, Apna HashMap likho' },
    { n: 39, m: 9, title: 'Heap ka istemaal', topics: 'priority_queue, K largest, Sort k-sorted array, Median priority queue, Merge k sorted lists' },
    { n: 40, m: 9, title: 'Apna Heap likho', topics: 'Priority queue using heap, O(n) heap constructor, Generic heap with comparator. Checkpoint.' },

    { n: 41, m: 10, title: 'Graph aur DFS', topics: 'Graph representation, Has path, Print all paths, Multisolver' },
    { n: 42, m: 10, title: 'Components', topics: 'Connected components, Is graph connected, Number of islands, Perfect friends, Hamiltonian path & cycle' },
    { n: 43, m: 10, title: 'BFS', topics: 'Breadth first traversal, Is cyclic, Is bipartite, Spread of infection' },
    { n: 44, m: 10, title: 'Shortest path aur ordering', topics: 'Dijkstra, Prim\u2019s MST, Iterative DFS, Topological sort. Checkpoint.' },

    { n: 45, m: 11, title: 'Pattern map aur Mock', topics: 'Poore course ka pattern map, 2 timed mock sets, weak-spot list, aage kya padhna hai' }
  ]
};
