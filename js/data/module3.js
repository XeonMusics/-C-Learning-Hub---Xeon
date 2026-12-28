(function () {
  window.COURSE_DATA = window.COURSE_DATA || {};

  const mini = (question, options, answer, explanation) => ({ question, options, answer, explanation });
  const syntax = (format, parts) => ({ format, parts });

  window.COURSE_DATA.module3 = {
    id: "module3",
    title: "Module 3 — Arrays and Pointers",
    shortTitle: "Module 3",
    description: "Store lists and tables, process matrix data, search and sort, then use pointers safely.",
    status: "complete",
    chapters: [
      {
        id: "array-basics",
        title: "Array basics",
        topics: [
          {
            id: "array-introduction",
            title: "Introduction and array representation",
            summary: "An array stores a fixed list of values with the same data type.",
            learningGoals: ["Explain an array in simple words.", "Identify the array name, size, and index.", "Read an array declaration."],
            explanation: [
              "An array is a finite, ordered collection of values with the same data type. The values are stored in contiguous memory locations.",
              "The array name identifies the collection. An index identifies one element. C indexes begin at 0.",
              "A one-dimensional array is like a list. A two-dimensional array is like a table."
            ],
            analogy: "An array is like a row of lockers. Every locker has a number, and every locker stores the same kind of item.",
            keyPoints: ["All elements have the same type.", "The index starts at 0.", "The last valid index is size - 1.", "Array elements are stored in contiguous memory."],
            syntax: syntax("data_type array_name[array_size];", [
              { label: "data_type", description: "The type of every element." },
              { label: "array_name", description: "The name of the array." },
              { label: "array_size", description: "The fixed number of elements." }
            ]),
            example: {
              title: "Declare and use an integer array",
              code: `#include <stdio.h>
int main(void)
{
    int marks[4] = {67, 87, 56, 77};
    printf("%d\\n", marks[0]);
    printf("%d\\n", marks[3]);
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Start main.", "Open main.", "Declare four integers and initialize them.", "Print the element at index 0.", "Print the element at index 3.", "Return 0.", "Close main."],
              output: `67
77`
            },
            diagram: { type: "memory", cells: [{ index: "marks[0]", value: "67" }, { index: "marks[1]", value: "87" }, { index: "marks[2]", value: "56" }, { index: "marks[3]", value: "77" }] },
            mistakes: ["Using index 1 for the first element.", "Using index size for the last element.", "Mixing different data types in one array.", "Trying to store more elements than the declared size."],
            understanding: ["I can explain the array index.", "I can identify the first and last valid index.", "I can read an array declaration."],
            miniQuiz: [
              mini("What is the first array index in C?", ["0", "1", "-1", "The array size"], 0, "C array indexes begin at 0."),
              mini("Which declaration creates 5 integers?", ["int a[5];", "int a(5);", "array int[5];", "int[5] a;"], 0, "int a[5]; declares five integers."),
              mini("What is the last valid index for an array of size 8?", ["8", "7", "9", "0"], 1, "The last valid index is size - 1.")
            ]
          },
          {
            id: "one-dimensional-arrays",
            title: "One-dimensional arrays",
            summary: "A 1D array stores one row of elements.",
            learningGoals: ["Declare, initialize, and read a 1D array.", "Use a for loop to process elements.", "Print array elements."],
            explanation: [
              "A one-dimensional array is a list of elements. It can be initialized at compile time or filled at run time.",
              "The loop variable i is usually used as the array index.",
              "For n elements, the loop uses i < n."
            ],
            analogy: "A 1D array is a single row of lockers numbered from 0.",
            keyPoints: ["Use arr[i] to access element i.", "Use i < n for n elements.", "Use &arr[i] in scanf.", "Use arr[i] in printf."],
            syntax: syntax("data_type name[size] = {values};", [
              { label: "size", description: "The number of elements." },
              { label: "{values}", description: "Optional compile-time initial values." },
              { label: "name[i]", description: "Accesses element i." }
            ]),
            example: {
              title: "Read and print n array elements",
              code: `#include <stdio.h>
int main(void)
{
    int arr[100], n;
    printf("Enter n: ");
    scanf("%d", &n);
    for (int i = 0; i < n; i++)
        scanf("%d", &arr[i]);
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Start main.", "Open main.", "Declare an array and n.", "Prompt for n.", "Read n.", "Loop from 0 to n - 1.", "Read one element.", "Loop again.", "Print each element.", "Return 0.", "Close main."],
              output: `Enter n: 4
10 20 30 40`
            },
            diagram: { type: "memory", cells: [{ index: "arr[0]", value: "10" }, { index: "arr[1]", value: "20" }, { index: "arr[2]", value: "30" }, { index: "arr[3]", value: "40" }] },
            mistakes: ["Using &arr instead of &arr[i] for one element.", "Using i <= n.", "Reading more values than the array size.", "Using a loop with an uninitialized n."],
            understanding: ["I can read n array elements.", "I can print every element.", "I can use i as the index."],
            miniQuiz: [
              mini("Which expression accesses the third element?", ["arr[2]", "arr[3]", "arr(2)", "arr{2}"], 0, "The third element has index 2."),
              mini("Which scanf form reads arr[i]?", ["scanf(\"%d\", arr[i]);", "scanf(\"%d\", &arr[i]);", "scanf(\"%d\", i);", "scanf(\"%d\", arr);"], 1, "Use &arr[i] for one element."),
              mini("Which loop condition processes n elements?", ["i <= n", "i < n", "i == n", "i > n"], 1, "Indexes run from 0 to n - 1.")
            ]
          },
          {
            id: "two-dimensional-arrays",
            title: "Two-dimensional arrays",
            summary: "A 2D array stores rows and columns.",
            learningGoals: ["Declare a 2D array.", "Use row and column indexes.", "Read and print a matrix."],
            explanation: [
              "A two-dimensional array is a table. It has rows and columns, and both indexes start at 0.",
              "The declaration must specify the number of columns. A declaration such as int arr[][] is invalid.",
              "Nested loops read and print a 2D array."
            ],
            analogy: "A 2D array is a classroom seating chart: first choose a row, then choose a seat in that row.",
            keyPoints: ["arr[i][j] means row i, column j.", "The column size is required.", "Use nested loops.", "The first row and column are 0."],
            syntax: syntax("data_type name[row_size][column_size];", [
              { label: "row_size", description: "The number of rows." },
              { label: "column_size", description: "The number of columns and a required declaration part." },
              { label: "name[i][j]", description: "Accesses the element at row i and column j." }
            ]),
            example: {
              title: "Read a 2D array",
              code: `#include <stdio.h>
int main(void)
{
    int a[2][3];
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 3; j++)
            scanf("%d", &a[i][j]);
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++)
            printf("%d ", a[i][j]);
        printf("\\n");
    }
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Start main.", "Open main.", "Declare 2 rows and 3 columns.", "Loop through rows.", "Loop through columns.", "Read a[i][j].", "Loop through rows.", "Loop through columns.", "Print a[i][j].", "Move to the next output row.", "Return 0.", "Close main."],
              output: `1 2 3
4 5 6`
            },
            diagram: { type: "grid", rows: [["a[0][0]", "a[0][1]", "a[0][2]"], ["a[1][0]", "a[1][1]", "a[1][2]"]] },
            mistakes: ["Writing int arr[][];", "Using one loop for a 2D array.", "Forgetting & in scanf.", "Using i for the column and j for the row."],
            understanding: ["I can identify row and column indexes.", "I know the column size is required.", "I can read a matrix with nested loops."],
            miniQuiz: [
              mini("Which declaration is valid?", ["int a[][];", "int a[2][3];", "int a[2];", "int a[2,3];"], 1, "The column size must be specified."),
              mini("What does a[1][2] mean?", ["Row 1, column 2", "Row 2, column 1", "A 1D array", "The first element"], 0, "The first index is row, the second is column."),
              mini("How many loops usually read a 2D array?", ["One", "Two nested loops", "Three loops", "No loops"], 1, "Use one loop for rows and one for columns.")
            ]
          },
          {
            id: "array-facts",
            title: "Array facts and safe indexing",
            summary: "Know array size, address behavior, initialization, and out-of-bounds risk.",
            learningGoals: ["Use sizeof to find an array size.", "Explain why invalid indexes are unsafe.", "Use a valid array initialization."],
            explanation: [
              "The sizeof operator gives the number of bytes occupied by an array. For an integer array, length is sizeof(arr) / sizeof(arr[0]).",
              "C does not automatically check array indexes. Accessing an invalid index is undefined behavior.",
              "The source's integer-array length loop using '\\0' is incorrect. An integer array does not have a null terminator.",
              "Note: the original notes had an error here, corrected. Use sizeof for an integer array length.",
              "An array name is a constant pointer. It cannot be incremented, but adding 1 to the address of an element moves by one element type."
            ],
            analogy: "A valid array index is a locker number that exists. C does not stop you from trying a nonexistent locker.",
            keyPoints: ["sizeof(array) gives bytes.", "Length = sizeof(array) / sizeof(array[0]).", "Array names cannot be incremented.", "Out-of-bounds access is undefined behavior."],
            syntax: syntax("int length = sizeof(arr) / sizeof(arr[0]);", [
              { label: "sizeof(arr)", description: "The total bytes occupied by the array." },
              { label: "sizeof(arr[0])", description: "The bytes occupied by one element." },
              { label: "length", description: "The number of elements." }
            ]),
            example: {
              title: "Find an integer array length",
              code: `#include <stdio.h>
int main(void)
{
    int arr[] = {1, 2, 3, 4, 5};
    int length = sizeof(arr) / sizeof(arr[0]);
    printf("Length = %d\\n", length);
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Start main.", "Open main.", "Create an integer array.", "Divide total bytes by one element's bytes.", "Print the length.", "Return 0.", "Close main."],
              output: `Length = 5`
            },
            diagram: { type: "memory", cells: [{ index: "arr[0]", value: "1" }, { index: "arr[1]", value: "2" }, { index: "arr[2]", value: "3" }, { index: "arr[3]", value: "4" }, { index: "arr[4]", value: "5" }] },
            mistakes: ["Using '\\0' to end an integer array.", "Using arr[5] for a size-5 array.", "Assuming out-of-bounds access always gives zero.", "Writing int arr[3] = {}; in C."],
            understanding: ["I can calculate an array length.", "I know why out-of-bounds access is unsafe.", "I know an integer array does not end with '\\0'."],
            miniQuiz: [
              mini("Which expression finds an integer array length?", ["sizeof(arr)", "sizeof(arr) / sizeof(arr[0])", "arr / 0", "strlen(arr)"], 1, "Divide total bytes by one element's bytes."),
              mini("What happens on an invalid index?", ["C always reports an error", "It is undefined behavior", "It returns zero", "It creates a new element"], 1, "C does not check the index automatically."),
              mini("Which initialization is valid for a zero-filled array?", ["int arr[3] = {}; ", "int arr[3] = {0};", "int arr[3] = { };", "int arr[] = ;"], 1, "Use {0} to initialize the array to zero.")
            ]
          }
        ]
      },
      {
        id: "array-operations",
        title: "Array operations",
        topics: [
          {
            id: "traversal-and-operations",
            title: "Traversal, insertion, deletion, and updating",
            summary: "Use loops to visit, insert, delete, and update array elements.",
            learningGoals: ["Traverse an array forward and backward.", "Insert and update an element.", "Explain deletion by shifting."],
            explanation: [
              "Traversal visits each element once. Forward traversal uses i = 0 to n - 1. Backward traversal uses i = n - 1 to 0.",
              "Insertion at index p moves later elements right. Deletion at p moves later elements left.",
              "Updating replaces the value at one valid index."
            ],
            analogy: "Changing an array is like changing a row of lockers. Inserting a new locker shifts the later lockers.",
            keyPoints: ["Forward traversal: i < n.", "Backward traversal: i >= 0.", "Insertion shifts right.", "Deletion shifts left."],
            syntax: syntax("for (int i = 0; i < n; i++)\n    process(arr[i]);", [
              { label: "i = 0", description: "Start at the first index." },
              { label: "i < n", description: "Continue while i is valid." },
              { label: "i++", description: "Move to the next index." }
            ]),
            example: {
              title: "Traverse an array backward",
              code: `#include <stdio.h>
int main(void)
{
    int arr[] = {10, 20, 30, 40};
    int n = 4;
    for (int i = n - 1; i >= 0; i--)
        printf("%d ", arr[i]);
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Start main.", "Open main.", "Create the array.", "Set n to 4.", "Start at the last index.", "Print arr[i].", "Return 0.", "Close main."],
              output: `40 30 20 10`
            },
            diagram: { type: "flow", nodes: ["Start at index 0", "Process arr[i]", "i++", "Stop when i == n"] },
            mistakes: ["Using i <= n in a forward loop.", "Starting backward traversal at n.", "Shifting elements in the wrong direction.", "Changing n after insertion or deletion."],
            understanding: ["I can traverse forward and backward.", "I can explain insertion shifts.", "I can explain deletion shifts."],
            miniQuiz: [
              mini("Which loop traverses backward?", ["i = 0; i < n; i++", "i = n - 1; i >= 0; i--", "i = n; i > 0; i++", "i = 1; i <= n; i--"], 1, "Start at n - 1 and decrement."),
              mini("Which direction does insertion shift?", ["Left", "Right", "No shift", "Random"], 1, "Later elements move right."),
              mini("Which direction does deletion shift?", ["Right", "Left", "No shift", "Random"], 1, "Later elements move left.")
            ],
            visualizer: {
              id: "array-traversal",
              title: "Array traversal",
              code: `for (i = 0; i < n; i++)
    printf("%d", arr[i]);`,
              steps: [
                { line: 1, values: { i: 0, n: 4 }, memory: [{ label: "arr[0]", value: 10 }, { label: "arr[1]", value: 20 }, { label: "arr[2]", value: 30 }, { label: "arr[3]", value: 40 }], explanation: "Start at index 0." },
                { line: 2, values: { i: 0, value: 10 }, memory: [{ label: "arr[0]", value: 10 }], explanation: "Read arr[0]." },
                { line: 1, values: { i: 1, n: 4 }, memory: [{ label: "arr[1]", value: 20 }], explanation: "Move to index 1." },
                { line: 2, values: { i: 1, value: 20 }, memory: [{ label: "arr[1]", value: 20 }], explanation: "Read arr[1]." },
                { line: 1, values: { i: 4, n: 4 }, memory: [], explanation: "i == n, so the loop stops." }
              ]
            }
          },
          {
            id: "pair-sum",
            title: "Pair sum",
            summary: "Find two array elements whose sum equals a target.",
            learningGoals: ["Use nested loops to check pairs.", "Print the pair indexes.", "Explain when no pair exists."],
            explanation: [
              "A pair sum problem checks two different elements. The second index j starts after i.",
              "If arr[i] + arr[j] equals the target, print the indexes.",
              "A flag can remember whether at least one pair was found."
            ],
            analogy: "Pair sum is like checking every two lockers to see if their values add to the target.",
            keyPoints: ["j starts at i + 1.", "Do not reuse the same element.", "Use a flag for no pair.", "The pair order is index order."],
            syntax: syntax("for (i = 0; i < n - 1; i++)\n    for (j = i + 1; j < n; j++)", [
              { label: "i", description: "The first element index." },
              { label: "j", description: "The second element index after i." },
              { label: "target", description: "The required sum." }
            ]),
            example: {
              title: "Find pairs with sum 15",
              code: `#include <stdio.h>
int main(void)
{
    int arr[] = {6, 8, 4, -5, 7, 9};
    int n = 6, target = 15, found = 0;
    for (int i = 0; i < n - 1; i++)
        for (int j = i + 1; j < n; j++)
            if (arr[i] + arr[j] == target) {
                printf("Pair (%d, %d)\\n", i, j);
                found = 1;
            }
    if (!found)
        printf("No pair found\\n");
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Start main.", "Open main.", "Create the array.", "Set n, target, and found.", "Loop over the first element.", "Loop over the second element.", "Check the sum.", "Print the pair indexes.", "Set found.", "Close the if.", "Print no pair if needed.", "Return 0.", "Close main."],
              output: `Pair (0, 5)
Pair (1, 4)`
            },
            diagram: { type: "flow", nodes: ["Choose i", "Choose j > i", "Check sum", "Print or continue"] },
            mistakes: ["Starting j at 0.", "Using the same element twice.", "Forgetting the no-pair message.", "Using <= n for j."],
            understanding: ["I can explain why j starts at i + 1.", "I can check every pair.", "I can report no pair."],
            miniQuiz: [
              mini("Why does j start at i + 1?", ["To avoid repeating a pair", "To print every index", "To start at 0", "To sort"], 0, "The second index is after i."),
              mini("Which condition checks a pair sum?", ["arr[i] + arr[j] == target", "arr[i] - arr[j] == target", "arr[i] == target", "arr[j] == target"], 0, "Add the two elements."),
              mini("What does found remember?", ["The array size", "Whether a pair was found", "The target", "The last index"], 1, "A flag records whether at least one pair was found.")
            ],
            tryIt: {
              type: "pair-sum",
              description: "Enter comma-separated numbers and a target. This simulation checks all pairs.",
              inputs: [
                { name: "numbers", label: "Numbers", type: "text", default: "6,8,4,-5,7,9" },
                { name: "target", label: "Target", type: "number", default: 15 }
              ]
            }
          },
          {
            id: "smallest-subarray",
            title: "Smallest subarray and K distinct elements",
            summary: "Use a window to find a small range that satisfies a condition.",
            learningGoals: ["Explain a sliding window.", "Track a current window.", "Find the smallest subarray for a sum."],
            explanation: [
              "A subarray is a continuous part of an array.",
              "A sliding window keeps a range of indexes. It expands to include more elements and shrinks when the condition is already satisfied.",
              "For a minimum sum problem, move the right edge forward and then move the left edge to make the window as small as possible."
            ],
            analogy: "A sliding window is like moving a frame across a line of lockers. You expand it until the condition is met, then shrink it.",
            keyPoints: ["A subarray is continuous.", "left and right mark the window.", "Expand the right edge.", "Shrink the left edge when possible."],
            syntax: syntax("while (right < n) {\n    add(arr[right++]);\n    while (condition_met) {\n        update_result();\n        remove(arr[left++]);\n    }\n}", [
              { label: "right", description: "The next element to add." },
              { label: "left", description: "The element to remove when shrinking." },
              { label: "condition_met", description: "A condition such as sum >= target." }
            ]),
            example: {
              title: "Smallest subarray with sum at least target",
              code: `#include <stdio.h>
int main(void)
{
    int arr[] = {2, 3, 1, 2, 4, 3};
    int n = 6, target = 7, left = 0, sum = 0, min = n + 1;
    for (int right = 0; right < n; right++) {
        sum += arr[right];
        while (sum >= target) {
            int length = right - left + 1;
            if (length < min) min = length;
            sum -= arr[left++];
        }
    }
    printf("Minimum length = %d\\n", min);
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Start main.", "Open main.", "Create the array.", "Set target and window variables.", "Expand the right edge.", "Add the next element.", "Shrink while the sum is enough.", "Calculate the current length.", "Update the minimum.", "Remove the left element.", "Print the minimum.", "Return 0.", "Close main."],
              output: `Minimum length = 2`
            },
            diagram: { type: "flow", nodes: ["Expand right", "Condition met?", "Update result", "Shrink left"] },
            mistakes: ["Using a non-contiguous selection.", "Forgetting to remove arr[left].", "Not updating the minimum.", "Starting left after the current right."],
            understanding: ["I can explain a sliding window.", "I know when to shrink.", "I can find the smallest valid length."],
            miniQuiz: [
              mini("What is a subarray?", ["A continuous part", "A sorted copy", "A pointer", "A 2D array"], 0, "A subarray uses contiguous elements."),
              mini("What does the right edge do?", ["Adds the next element", "Removes the first element", "Sorts", "Returns"], 0, "The right edge expands the window."),
              mini("When do we shrink?", ["When the condition is met", "At the start", "Never", "When the array ends"], 0, "Shrink while the condition remains met.")
            ]
          }
        ]
      },
      {
        id: "matrices-search-sort",
        title: "Matrices, search, and sort",
        topics: [
          {
            id: "matrix-operations",
            title: "Transpose, addition, and multiplication",
            summary: "Use nested loops to transform and combine matrices.",
            learningGoals: ["Create a transpose.", "Add two matrices.", "Multiply compatible matrices."],
            explanation: [
              "A transpose swaps rows and columns: trans[j][i] = mat[i][j].",
              "Matrix addition adds corresponding elements.",
              "Matrix multiplication requires the first matrix's columns to equal the second matrix's rows.",
              "The source matrix multiplication used r and c for both dimensions and system(\"cls\"). The website version uses separate row and column dimensions and portable code.",
              "Note: the original notes had an error here, corrected."
            ],
            analogy: "A transpose turns a table on its side. Matrix multiplication combines a row from the first matrix with a column from the second.",
            keyPoints: ["Transpose swaps row and column.", "Addition uses matching positions.", "Multiplication uses a row × column sum.", "Dimensions must be compatible."],
            syntax: syntax("for (i = 0; i < rows; i++)\n    for (j = 0; j < cols; j++)\n        result[i][j] = ...", [
              { label: "rows", description: "The number of rows." },
              { label: "cols", description: "The number of columns." },
              { label: "k", description: "The shared dimension in matrix multiplication." }
            ]),
            example: {
              title: "Matrix multiplication",
              code: `#include <stdio.h>
int main(void)
{
    int a[2][3] = {{1,2,3},{4,5,6}};
    int b[3][2] = {{7,8},{9,10},{11,12}};
    int result[2][2] = {0};
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++)
            for (int k = 0; k < 3; k++)
                result[i][j] += a[i][k] * b[k][j];
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++)
            printf("%d ", result[i][j]);
        printf("\\n");
    }
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Start main.", "Open main.", "Create a 2 × 3 matrix.", "Create a 3 × 2 matrix.", "Create a 2 × 2 result and initialize to zero.", "Loop over result rows.", "Loop over result columns.", "Loop over the shared dimension.", "Add a[i][k] × b[k][j].", "Loop over result rows.", "Loop over result columns.", "Print result[i][j].", "Move to the next row.", "Return 0.", "Close main."],
              output: `58 64
139 154`
            },
            diagram: { type: "grid", rows: [["1", "2", "3"], ["4", "5", "6"]] },
            mistakes: ["Using the same dimension for all matrices.", "Forgetting to initialize result to zero.", "Using a 3D loop incorrectly.", "Multiplying incompatible matrices."],
            understanding: ["I can explain transpose.", "I can add corresponding elements.", "I can multiply compatible matrices."],
            miniQuiz: [
              mini("What does transpose do?", ["Swaps rows and columns", "Adds matrices", "Sorts", "Reverses one row"], 0, "Transpose swaps row and column indexes."),
              mini("When can two matrices be multiplied?", ["First columns equal second rows", "Both have 2 rows", "Both have 2 columns", "Always"], 0, "The shared dimensions must match."),
              mini("What should result[i][j] start at?", ["Zero", "One", "The first element", "No value"], 0, "Multiplication starts from zero.")
            ]
          },
          {
            id: "bubble-linear",
            title: "Bubble sort and linear search",
            summary: "Sort adjacent elements and search one element at a time.",
            learningGoals: ["Explain bubble sort.", "Trace one pass.", "Use linear search and return -1."],
            explanation: [
              "Bubble sort compares adjacent elements and swaps them when they are in the wrong order.",
              "Each pass places one largest value at the end.",
              "Linear search checks elements from left to right and returns the first matching index."
            ],
            analogy: "Bubble sort is like repeatedly swapping neighboring lockers until the largest values bubble to the end.",
            keyPoints: ["Bubble sort compares neighbors.", "A pass places one largest value.", "Linear search checks one element at a time.", "Not found is returned as -1."],
            syntax: syntax("for (i = 0; i < n - 1; i++)\n    for (j = 0; j < n - i - 1; j++)\n        if (arr[j] > arr[j + 1]) swap;", [
              { label: "i", description: "The pass number." },
              { label: "j", description: "The adjacent pair index." },
              { label: "swap", description: "Exchange arr[j] and arr[j + 1]." }
            ]),
            example: {
              title: "Bubble sort",
              code: `#include <stdio.h>
int main(void)
{
    int arr[] = {5, 1, 4, 2};
    int n = 4;
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - i - 1; j++)
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Start main.", "Open main.", "Create the array.", "Set n.", "Run one pass for each element.", "Compare adjacent elements.", "If out of order, open the swap.", "Save arr[j].", "Move arr[j + 1] left.", "Move temp right.", "Close the swap.", "Print sorted elements.", "Return 0.", "Close main."],
              output: `1 2 4 5`
            },
            diagram: { type: "memory", cells: [{ index: "0", value: "5" }, { index: "1", value: "1" }, { index: "2", value: "4" }, { index: "3", value: "2" }] },
            mistakes: ["Comparing non-adjacent elements.", "Using j < n instead of n - i - 1.", "Forgetting to swap.", "Returning 0 when the target is not found."],
            understanding: ["I can explain one bubble-sort pass.", "I can trace adjacent swaps.", "I know linear search returns -1."],
            miniQuiz: [
              mini("Which elements does bubble sort compare?", ["Adjacent", "Random", "Only first and last", "Rows"], 0, "Bubble sort compares neighbors."),
              mini("What does linear search return if not found?", ["0", "-1", "n", "The first element"], 1, "A not-found result is -1."),
              mini("What happens in each pass?", ["One largest value reaches its end", "The array is deleted", "Rows are swapped", "The target is sorted"], 0, "Each pass moves one largest value to the end.")
            ],
            visualizer: {
              id: "bubble-sort",
              title: "Bubble sort first pass",
              code: `if (arr[j] > arr[j+1]) swap;
if (arr[j] > arr[j+1]) swap;
if (arr[j] > arr[j+1]) swap;`,
              steps: [
                { line: 1, values: { j: 0, "arr[j]": 5, "arr[j+1]": 1 }, memory: [{ label: "0", value: 5 }, { label: "1", value: 1 }, { label: "2", value: 4 }, { label: "3", value: 2 }], explanation: "Compare 5 and 1." },
                { line: 1, values: { j: 0, "arr[j]": 1, "arr[j+1]": 5 }, memory: [{ label: "0", value: 1 }, { label: "1", value: 5 }, { label: "2", value: 4 }, { label: "3", value: 2 }], explanation: "Swap 5 and 1." },
                { line: 2, values: { j: 1, "arr[j]": 5, "arr[j+1]": 4 }, memory: [{ label: "0", value: 1 }, { label: "1", value: 5 }, { label: "2", value: 4 }, { label: "3", value: 2 }], explanation: "Compare 5 and 4." },
                { line: 2, values: { j: 1, "arr[j]": 4, "arr[j+1]": 5 }, memory: [{ label: "0", value: 1 }, { label: "1", value: 4 }, { label: "2", value: 5 }, { label: "3", value: 2 }], explanation: "Swap 5 and 4." },
                { line: 3, values: { j: 2, "arr[j]": 5, "arr[j+1]": 2 }, memory: [{ label: "0", value: 1 }, { label: "1", value: 4 }, { label: "2", value: 5 }, { label: "3", value: 2 }], explanation: "Compare 5 and 2." },
                { line: 3, values: { j: 2, "arr[j]": 2, "arr[j+1]": 5 }, memory: [{ label: "0", value: 1 }, { label: "1", value: 4 }, { label: "2", value: 2 }, { label: "3", value: 5 }], explanation: "The largest value reaches the end." }
              ]
            }
          },
          {
            id: "three-dimensional-arrays",
            title: "Three-dimensional arrays",
            summary: "A 3D array adds a depth dimension to rows and columns.",
            learningGoals: ["Read a 3D declaration.", "Use three indexes.", "Process a 3D array with nested loops."],
            explanation: [
              "A 3D array has three dimensions. It can be seen as a collection of 2D tables.",
              "The syntax uses three sizes: arr[x][y][z].",
              "Three nested loops visit every element."
            ],
            analogy: "A 3D array is like a set of tables stacked in layers.",
            keyPoints: ["arr[x][y][z] uses three indexes.", "The first index selects a layer.", "Three nested loops are used.", "All elements have the same type."],
            syntax: syntax("data_type name[depth][rows][columns];", [
              { label: "depth", description: "The number of layers." },
              { label: "rows", description: "Rows in each layer." },
              { label: "columns", description: "Columns in each layer." }
            ]),
            example: {
              title: "Read a 3D array",
              code: `#include <stdio.h>
int main(void)
{
    int a[2][2][2];
    for (int x = 0; x < 2; x++)
        for (int y = 0; y < 2; y++)
            for (int z = 0; z < 2; z++)
                scanf("%d", &a[x][y][z]);
    printf("%d\\n", a[1][0][1]);
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Start main.", "Open main.", "Declare a 2 × 2 × 2 array.", "Loop over depth.", "Loop over rows.", "Loop over columns.", "Read a[x][y][z].", "Print one element.", "Return 0.", "Close main."],
              output: `7`
            },
            diagram: { type: "flow", nodes: ["Layer x", "Row y", "Column z", "Element arr[x][y][z]"] },
            mistakes: ["Using only two indexes.", "Forgetting a dimension.", "Using the wrong loop order.", "Using an invalid index."],
            understanding: ["I can read a 3D declaration.", "I know the meaning of three indexes.", "I can process with nested loops."],
            miniQuiz: [
              mini("How many indexes does a 3D array use?", ["1", "2", "3", "4"], 2, "A 3D array uses three indexes."),
              mini("What is the first index?", ["Layer", "Column", "Length", "Pointer"], 0, "The first index selects a layer."),
              mini("How many nested loops usually visit all elements?", ["One", "Two", "Three", "Four"], 2, "Use three nested loops.")
            ]
          },
          {
            id: "n-queens",
            title: "N Queens",
            summary: "Place N queens so no two attack each other.",
            learningGoals: ["Explain the N Queens rule.", "Use backtracking.", "Read a safe placement check."],
            explanation: [
              "The N Queens problem places N queens on an N × N board. No two queens may share a row, column, or diagonal.",
              "Backtracking tries one queen per column. If a placement is unsafe, it removes the queen and tries another row.",
              "The source uses a board and recursive solveNQUtil."
            ],
            analogy: "N Queens is like placing N kings on a chessboard while keeping every row, column, and diagonal free.",
            keyPoints: ["One queen per column.", "Check row and both diagonals.", "Place, recurse, and backtrack.", "The base case is all columns placed."],
            syntax: syntax("if (is_safe(board, row, col)) {\n    board[row][col] = 1;\n    if (solve(board, col + 1)) return true;\n    board[row][col] = 0;\n}", [
              { label: "is_safe", description: "Checks row and diagonals." },
              { label: "board[row][col]", description: "Places or removes a queen." },
              { label: "backtrack", description: "Sets the cell back to 0." }
            ]),
            example: {
              title: "N Queens safe check",
              code: `#include <stdio.h>
#include <stdbool.h>
#define N 4

bool is_safe(int board[N][N], int row, int col)
{
    for (int i = 0; i < col; i++)
        if (board[row][i]) return false;
    for (int i = row, j = col; i >= 0 && j >= 0; i--, j--)
        if (board[i][j]) return false;
    for (int i = row, j = col; i < N && j >= 0; i++, j--)
        if (board[i][j]) return false;
    return true;
}`,
              lineExplanations: ["Include stdio.h.", "Include bool.", "Define N.", "A blank line.", "Start is_safe.", "Open body.", "Check the current row.", "Return false if a queen is on the left.", "Check the upper-left diagonal.", "Return false if a queen is found.", "Check the lower-left diagonal.", "Return false if a queen is found.", "Return true.", "Close is_safe."],
              output: `The 4-Queens solution is placed by the recursive solver.`
            },
            diagram: { type: "grid", rows: [["Q", ".", ".", "."], [".", ".", "Q", "."], [".", ".", ".", "Q"], [".", "Q", ".", "."]] },
            mistakes: ["Checking only rows.", "Forgetting diagonal checks.", "Not removing a failed queen.", "Missing the base case."],
            understanding: ["I can explain the three attack directions.", "I can explain backtracking.", "I can identify the base case."],
            miniQuiz: [
              mini("What does is_safe check?", ["Row and diagonals", "Only rows", "Only columns", "The array size"], 0, "It checks the row and both diagonals."),
              mini("What is backtracking?", ["Removing a failed choice", "Sorting", "Printing", "Reading"], 0, "Backtracking removes a failed placement."),
              mini("What is the base case?", ["All columns placed", "The first row", "The first column", "No queens"], 0, "The base case is when all queens are placed.")
            ]
          }
        ]
      },
      {
        id: "pointers",
        title: "Pointers",
        topics: [
          {
            id: "pointer-introduction",
            title: "Pointer introduction",
            summary: "A pointer stores the address of another variable.",
            learningGoals: ["Declare and initialize a pointer.", "Use & and *.", "Explain pointer increment."],
            explanation: [
              "A pointer is a variable that stores an address.",
              "The & operator gives the address of a variable. The * operator accesses the value at an address.",
              "The source wrote *p=&a, which is incorrect. The correct statement is p=&a.",
              "Note: the original notes had an error here, corrected.",
              "Pointer increment moves by sizeof(the pointed-to type). It is not a fixed two-byte increment."
            ],
            analogy: "A pointer is a house address. *p is the person living at that address.",
            keyPoints: ["int *p; declares an integer pointer.", "p = &a; stores a's address.", "*p accesses a's value.", "p++ moves by sizeof(*p)."],
            syntax: syntax("int *p;\np = &a;\nprintf(\"%d\", *p);", [
              { label: "int *p", description: "Declares p as a pointer to int." },
              { label: "&a", description: "The address of a." },
              { label: "*p", description: "The value stored at p's address." }
            ]),
            example: {
              title: "Store and dereference an address",
              code: `#include <stdio.h>
int main(void)
{
    int a = 5;
    int *p = &a;
    printf("Address: %p\\n", (void *)p);
    printf("Value: %d\\n", *p);
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Start main.", "Open main.", "Create an integer.", "Create a pointer to a.", "Print the address.", "Print the value through the pointer.", "Return 0.", "Close main."],
              output: `Address: 0x...
Value: 5`
            },
            diagram: { type: "pointer", variable: "a", value: "5", pointer: "p", address: "&a" },
            mistakes: ["Writing *p = &a.", "Using & with a pointer in printf.", "Thinking p++ adds 1 byte.", "Using *p before p has a valid address."],
            understanding: ["I can declare a pointer.", "I know p = &a is correct.", "I know *p accesses the value."],
            miniQuiz: [
              mini("Which statement stores a's address in p?", ["*p = &a", "p = &a", "p = *a", "&p = a"], 1, "p = &a stores the address."),
              mini("What does *p mean?", ["The address", "The value at p", "A new pointer", "A function"], 1, "*p dereferences p."),
              mini("How far does p++ move?", ["One byte", "sizeof(*p)", "Always 2 bytes", "No movement"], 1, "Pointer increment uses the pointed-to type size.")
            ]
          },
          {
            id: "pointer-array-reference",
            title: "Array of pointers and call by reference",
            summary: "An array of pointers stores multiple addresses, and pointers can change caller variables.",
            learningGoals: ["Create an array of integer pointers.", "Read values through pointers.", "Swap values with call by reference."],
            explanation: [
              "An array of pointers stores addresses. ptrArray[0] can point to a, ptrArray[1] to b, and so on.",
              "A call-by-reference function receives pointers and uses * to change the caller's variables.",
              "The function swap(&a, &b) passes addresses. It changes the values at those addresses."
            ],
            analogy: "An array of pointers is a row of address cards. Each card points to a separate value.",
            keyPoints: ["int *ptr[4] stores four integer addresses.", "ptr[i] points to a variable.", "*ptr[i] reads its value.", "swap(&a, &b) uses call by reference."],
            syntax: syntax("int *ptr[4];\nptr[0] = &a;\nvoid swap(int *x, int *y);", [
              { label: "int *ptr[4]", description: "An array of four integer pointers." },
              { label: "ptr[0] = &a", description: "Store a's address." },
              { label: "*x", description: "The value at address x." }
            ]),
            example: {
              title: "Array of pointers and swap",
              code: `#include <stdio.h>
void swap(int *x, int *y);
int main(void)
{
    int a = 10, b = 20;
    int *ptr[2] = {&a, &b};
    printf("%d %d\\n", *ptr[0], *ptr[1]);
    swap(&a, &b);
    printf("%d %d\\n", a, b);
    return 0;
}
void swap(int *x, int *y)
{
    int temp = *x;
    *x = *y;
    *y = temp;
}`,
              lineExplanations: ["Include stdio.h.", "Declare swap.", "Start main.", "Open main.", "Create a and b.", "Create an array of two pointers.", "Read values through pointers.", "Pass addresses to swap.", "Print the swapped values.", "Return 0.", "Close main.", "A blank line.", "Define swap.", "Open the body.", "Save *x.", "Assign *y to *x.", "Assign temp to *y.", "Close swap."],
              output: `10 20
20 10`
            },
            diagram: { type: "pointer", variable: "a", value: "10", pointer: "ptr[0]", address: "&a" },
            mistakes: ["Using ptr[0] = a instead of &a.", "Using *ptr instead of *ptr[i].", "Forgetting & in swap(&a, &b).", "Forgetting * in the function body."],
            understanding: ["I can create an array of pointers.", "I can read through ptr[i].", "I can explain call by reference."],
            miniQuiz: [
              mini("Which statement stores a's address?", ["ptr[0] = a", "ptr[0] = &a", "*ptr[0] = &a", "ptr = a"], 1, "Use &a."),
              mini("What does *ptr[0] return?", ["The address", "The value at the address", "A pointer array", "A function"], 1, "*ptr[0] dereferences the pointer."),
              mini("Which call uses call by reference?", ["swap(a, b)", "swap(&a, &b)", "swap(*a, *b)", "swap(a*, b*)"], 1, "Pass addresses with &.")
            ]
          }
        ]
      }
    ],
    questionBank: [
      { id: "m3-q1", question: "Write a C program to find the pair sum.", marks: 8, answer: { definition: "Pair sum checks two different elements whose sum equals a target.", syntax: "for (i = 0; i < n - 1; i++)\n    for (j = i + 1; j < n; j++)", program: `#include <stdio.h>
int main(void) {
    int arr[] = {6,8,4,-5,7,9}, n = 6, target = 15;
    for (int i = 0; i < n - 1; i++)
        for (int j = i + 1; j < n; j++)
            if (arr[i] + arr[j] == target)
                printf("(%d,%d)\\n", i, j);
    return 0;
}`, output: `(0,5)\n(1,4)`, conclusion: "The nested loops compare every valid pair once." } },
      { id: "m3-q2", question: "Write a C program that accepts a list of integers from the user, sorts them using Bubble Sort, and prints both the unsorted and sorted lists. Also explain how Bubble Sort works.", marks: 8, answer: { definition: "Bubble sort compares adjacent elements and swaps them if they are out of order.", syntax: "if (arr[j] > arr[j + 1]) swap;", program: `#include <stdio.h>
int main(void) {
    int arr[20], n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - i - 1; j++)
            if (arr[j] > arr[j + 1]) {
                int t = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = t;
            }
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    return 0;
}`, output: `Unsorted: 5 1 4 2\nSorted: 1 2 4 5`, conclusion: "Each pass places one largest value at the end." } },
      { id: "m3-q3", question: "Write a C program to find the transpose of a given matrix.", marks: 8, answer: { definition: "Transpose swaps rows and columns.", syntax: "trans[j][i] = mat[i][j];", program: `#include <stdio.h>
int main(void) {
    int mat[2][3] = {{1,2,3},{4,5,6}}, trans[3][2];
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 3; j++)
            trans[j][i] = mat[i][j];
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 2; j++) printf("%d ", trans[i][j]);
        printf("\\n");
    }
    return 0;
}`, output: `1 4\n2 5\n3 6`, conclusion: "The 2 × 3 matrix becomes a 3 × 2 matrix." } },
      { id: "m3-q4", question: "Write a C program to read N numbers into an array and perform Linear Search.", marks: 8, answer: { definition: "Linear search checks each element from index 0 until a match is found.", syntax: "for (i = 0; i < n; i++)\n    if (arr[i] == target) return i;", program: `#include <stdio.h>
int main(void) {
    int arr[] = {10,20,30,40}, n = 4, target = 30;
    for (int i = 0; i < n; i++)
        if (arr[i] == target) {
            printf("%d\\n", i);
            return 0;
        }
    printf("-1\\n");
    return 0;
}`, output: `2`, conclusion: "The target is found at index 2." } },
      { id: "m3-q5", question: "Write a C program that accepts an array of integers and a target integer, and returns the index of the target using a user-defined function. If not found, return -1.", marks: 8, answer: { definition: "A user-defined search function returns the first matching index or -1.", syntax: "int search(int arr[], int n, int target);", program: `#include <stdio.h>
int search(int arr[], int n, int target);
int main(void) {
    int arr[] = {4,8,15,16}, n = 4;
    printf("%d\\n", search(arr,n,15));
    return 0;
}
int search(int arr[], int n, int target) {
    for (int i = 0; i < n; i++)
        if (arr[i] == target) return i;
    return -1;
}`, output: `2`, conclusion: "The function returns the first match or -1." } },
      { id: "m3-q6", question: "Explain pointer declaration and syntax in C with suitable examples.", marks: 8, answer: { definition: "A pointer stores the address of another variable.", syntax: "int *p;\np = &a;\nprintf(\"%d\", *p);", program: `#include <stdio.h>
int main(void) {
    int a = 5;
    int *p = &a;
    printf("%d\\n", *p);
    return 0;
}`, output: `5`, conclusion: "p stores a's address and *p reads a's value." } },
      { id: "m3-q7", question: "Write a C program to display the sum of two matrices.", marks: 8, answer: { definition: "Matrix addition adds corresponding elements.", syntax: "sum[i][j] = a[i][j] + b[i][j];", program: `#include <stdio.h>
int main(void) {
    int a[2][2]={{1,2},{3,4}}, b[2][2]={{5,6},{7,8}}, sum[2][2];
    for (int i=0;i<2;i++)
        for (int j=0;j<2;j++)
            sum[i][j]=a[i][j]+b[i][j];
    for (int i=0;i<2;i++) {
        for (int j=0;j<2;j++) printf("%d ",sum[i][j]);
        printf("\\n");
    }
    return 0;
}`, output: `6 8\n10 12`, conclusion: "Each result element is the sum of matching positions." } },
      { id: "m3-q8", question: "Write a C program to perform multiplication of two matrices and display the resultant matrix.", marks: 8, answer: { definition: "Matrix multiplication uses a row from the first matrix and a column from the second.", syntax: "result[i][j] += a[i][k] * b[k][j];", program: `#include <stdio.h>
int main(void) {
    int a[2][2]={{1,2},{3,4}}, b[2][2]={{5,6},{7,8}}, r[2][2]={0};
    for (int i=0;i<2;i++)
        for (int j=0;j<2;j++)
            for (int k=0;k<2;k++)
                r[i][j]+=a[i][k]*b[k][j];
    for (int i=0;i<2;i++) {
        for (int j=0;j<2;j++) printf("%d ",r[i][j]);
        printf("\\n");
    }
    return 0;
}`, output: `19 22\n43 50`, conclusion: "The result uses the shared dimension k." } }
    ],
    quiz: [
      { id: "m3-quiz-1", question: "What is the first array index?", options: ["0", "1", "-1", "The size"], answer: 0, explanation: "C indexes begin at 0." },
      { id: "m3-quiz-2", question: "Which declaration creates 5 integers?", options: ["int a[5];", "int a(5);", "array int[5];", "int[5] a;"], answer: 0, explanation: "int a[5]; creates five integers." },
      { id: "m3-quiz-3", question: "Which 2D declaration is valid?", options: ["int a[][];", "int a[2][3];", "int a[2];", "int a[2,3];"], answer: 1, explanation: "The column size is required." },
      { id: "m3-quiz-4", question: "Which expression finds an integer array length?", options: ["sizeof(a)", "sizeof(a)/sizeof(a[0])", "strlen(a)", "a.length"], answer: 1, explanation: "Divide total bytes by one element's bytes." },
      { id: "m3-quiz-5", question: "What happens for arr[5] when size is 5?", options: ["Returns zero", "Undefined behavior", "Creates an element", "Returns 5"], answer: 1, explanation: "The index is out of bounds." },
      { id: "m3-quiz-6", question: "Which loop traverses backward?", options: ["i=0;i<n;i++", "i=n-1;i>=0;i--", "i=n;i>0;i++", "i=1;i<=n;i--"], answer: 1, explanation: "Start at n - 1 and decrement." },
      { id: "m3-quiz-7", question: "Why does j start at i + 1 in pair sum?", options: ["To avoid repeated pairs", "To sort", "To start at 0", "To print"], answer: 0, explanation: "The second index is after i." },
      { id: "m3-quiz-8", question: "What does transpose do?", options: ["Swaps rows and columns", "Adds matrices", "Sorts", "Reverses"], answer: 0, explanation: "Transpose swaps row and column indexes." },
      { id: "m3-quiz-9", question: "When can matrices multiply?", options: ["First columns equal second rows", "Both have 2 rows", "Both have 2 columns", "Always"], answer: 0, explanation: "The shared dimensions must match." },
      { id: "m3-quiz-10", question: "Which elements does bubble sort compare?", options: ["Adjacent", "Random", "Only first and last", "Rows"], answer: 0, explanation: "Bubble sort compares neighbors." },
      { id: "m3-quiz-11", question: "What does linear search return if not found?", options: ["0", "-1", "n", "The first element"], answer: 1, explanation: "A not-found result is -1." },
      { id: "m3-quiz-12", question: "How many indexes does a 3D array use?", options: ["1", "2", "3", "4"], answer: 2, explanation: "A 3D array uses three indexes." },
      { id: "m3-quiz-13", question: "Which statement stores a's address in p?", options: ["*p=&a", "p=&a", "p=*a", "&p=a"], answer: 1, explanation: "p = &a stores the address." },
      { id: "m3-quiz-14", question: "What does *p access?", options: ["The address", "The value at p", "The pointer type", "A function"], answer: 1, explanation: "*p dereferences p." },
      { id: "m3-quiz-15", question: "Find the bug: int arr[3]={};", options: ["Use {0}", "Use [3]", "Use int*", "No bug"], answer: 0, explanation: "Empty braces are not valid C initialization." }
    ],
    labPrograms: [],
    quickRevision: [
      { title: "1D array", code: "int arr[5];\narr[0] = 10;" },
      { title: "2D array", code: "int a[2][3];\na[i][j] = value;" },
      { title: "Array length", code: "int n = sizeof(arr) / sizeof(arr[0]);" },
      { title: "Pair sum", code: "for (i=0;i<n-1;i++)\n    for (j=i+1;j<n;j++)" },
      { title: "Transpose", code: "trans[j][i] = mat[i][j];" },
      { title: "Matrix multiply", code: "result[i][j] += a[i][k] * b[k][j];" },
      { title: "Pointer", code: "int *p;\np = &a;\nprintf(\"%d\", *p);" },
      { title: "Call by reference", code: "void swap(int *x, int *y);\nswap(&a, &b);" }
    ]
  };
})();
