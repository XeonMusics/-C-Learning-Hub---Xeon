(function () {
  window.COURSE_DATA = window.COURSE_DATA || {};

  const mini = (question, options, answer, explanation) => ({ question, options, answer, explanation });
  const syntax = (format, parts) => ({ format, parts });

  window.COURSE_DATA.module5 = {
    id: "module5",
    title: "Module 5 — Strings",
    shortTitle: "Module 5",
    description: "Represent text with character arrays, read and write strings safely, and use standard string functions.",
    status: "complete",
    chapters: [
      {
        id: "string-basics",
        title: "String basics",
        topics: [
          {
            id: "string-introduction",
            title: "Introduction and the null character",
            summary: "A C string is a character array ending with '\\0'.",
            learningGoals: ["Explain a C string.", "Identify the null character.", "Declare and initialize a character array."],
            explanation: [
              "A C string is a character array that stores text in contiguous memory.",
              "A string is terminated by the null character '\\0'. The null character is not a printable character.",
              "There is no separate string data type in C. A string is an array of char.",
              "The source has invalid character array declarations such as char arr[5] = \"hello\" and mismatched explicit initializers.",
              "Note: the original notes had an error here, corrected. Use char arr[6] = \"hello\" or char arr[] = \"hello\"."
            ],
            analogy: "A C string is a row of character boxes. '\\0' is the end marker that tells C when to stop.",
            keyPoints: ["A string is a char array.", "It ends with '\\0'.", "The array size must include '\\0'.", "String literals are enclosed in double quotes."],
            syntax: syntax("char name[size] = \"text\";", [
              { label: "char", description: "The element type." },
              { label: "name", description: "The string variable name." },
              { label: "size", description: "The storage size including '\\0'." },
              { label: "\"text\"", description: "A string literal." }
            ]),
            example: {
              title: "Declare a string",
              code: `#include <stdio.h>
int main(void)
{
    char word[] = "hello";
    printf("%s\\n", word);
    printf("Length storage: %zu\\n", sizeof(word));
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Start main.", "Open main.", "Create a character array from the string literal.", "Print the string.", "Print the array size including '\\0'.", "Return 0.", "Close main."],
              output: `hello
Length storage: 6`
            },
            diagram: { type: "memory", cells: [{ index: "s[0]", value: "h" }, { index: "s[1]", value: "e" }, { index: "s[2]", value: "l" }, { index: "s[3]", value: "l" }, { index: "s[4]", value: "o" }, { index: "s[5]", value: "\\0" }] },
            mistakes: ["Forgetting the null character.", "Using a size too small for the text.", "Using char arr[5] = \"hello\".", "Writing char arr[5] = {hello};"],
            understanding: ["I can explain '\\0'.", "I know a string needs storage for the null character.", "I can declare a valid string."],
            miniQuiz: [
              mini("What terminates a C string?", ["'\\0'", "' '", "'\\n'", "A comma"], 0, "The null character terminates a C string."),
              mini("How much storage does \"hello\" need?", ["5", "6", "4", "10"], 1, "Five characters plus '\\0' need 6 bytes."),
              mini("Which declaration is valid?", ["char s[5]=\"hello\";", "char s[]=\"hello\";", "char s[5]={hello};", "char s[0]=\"Hello\";"], 1, "An omitted size lets the compiler include '\\0'.")
            ]
          },
          {
            id: "reading-writing",
            title: "Reading and writing strings",
            summary: "Use scanf for one word and fgets for a line with spaces.",
            learningGoals: ["Read one word with scanf.", "Read a line with fgets.", "Print a string with printf or puts."],
            explanation: [
              "scanf(\"%s\", name) reads characters until whitespace.",
              "fgets(name, size, stdin) reads a line and is bounded by the array size.",
              "The source uses gets(), which was removed from standard C. Use fgets() or a bounded scanset.",
              "Note: the original notes had an error here, corrected.",
              "The source's fgets example wrote stdlin; the correct stream is stdin."
            ],
            analogy: "scanf(\"%s\") reads one word. fgets reads a whole line, including spaces, until Enter.",
            keyPoints: ["Do not use &name with scanf(\"%s\").", "fgets is bounded by sizeof(name).", "The stream argument is stdin.", "puts prints a string and adds a newline."],
            syntax: syntax("scanf(\"%s\", name);\nfgets(name, sizeof(name), stdin);\nprintf(\"%s\", name);", [
              { label: "%s", description: "Reads one whitespace-separated word." },
              { label: "fgets", description: "Reads a bounded line." },
              { label: "stdin", description: "The standard input stream." }
            ]),
            example: {
              title: "Read a line safely",
              code: `#include <stdio.h>
int main(void)
{
    char name[30];
    printf("Enter name: ");
    fgets(name, sizeof(name), stdin);
    printf("Name: ");
    puts(name);
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Start main.", "Open main.", "Create a character array.", "Prompt the user.", "Read at most sizeof(name) - 1 characters.", "Print a label.", "Print the line with puts.", "Return 0.", "Close main."],
              output: `Enter name: Dennis Ritchie
Name: Dennis Ritchie`
            },
            diagram: { type: "flow", nodes: ["Read input", "Whitespace?", "scanf stops", "fgets reads a line"] },
            mistakes: ["Using &name with scanf(\"%s\").", "Using gets().", "Writing stdlin instead of stdin.", "Forgetting the array size in fgets."],
            understanding: ["I know scanf stops at whitespace.", "I can use fgets safely.", "I know the stream is stdin."],
            miniQuiz: [
              mini("Which function reads a bounded line?", ["gets", "fgets", "putchar", "strlen"], 1, "fgets reads a bounded line."),
              mini("What is the correct stream for keyboard input?", ["stdin", "stdlin", "stdout", "stderr"], 0, "The keyboard stream is stdin."),
              mini("Which scanf form is correct?", ["scanf(\"%s\", &name)", "scanf(\"%s\", name)", "scanf(\"%s\", *name)", "scanf(\"%s\", name[0])"], 1, "A char array name already points to the first element.")
            ]
          },
          {
            id: "character-io",
            title: "Reading and writing characters",
            summary: "getchar reads one character; putchar writes one character.",
            learningGoals: ["Use getchar.", "Use putchar.", "Explain character input/output."],
            explanation: [
              "getchar reads one character from standard input.",
              "putchar writes one character to standard output.",
              "These functions work with char values."
            ],
            analogy: "getchar picks one letter from the input stream; putchar places one letter on the screen.",
            keyPoints: ["getchar returns one character.", "putchar writes one character.", "Both are declared in stdio.h.", "Use int to store getchar's return value in general."],
            syntax: syntax("int ch = getchar();\nputchar(ch);", [
              { label: "getchar", description: "Reads one character." },
              { label: "putchar", description: "Writes one character." },
              { label: "int ch", description: "A safe variable for getchar's return value." }
            ]),
            example: {
              title: "Read and print one character",
              code: `#include <stdio.h>
int main(void)
{
    int ch = getchar();
    putchar(ch);
    putchar('\\n');
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Start main.", "Open main.", "Read one character.", "Write the character.", "Write a newline.", "Return 0.", "Close main."],
              output: `A`
            },
            diagram: { type: "flow", nodes: ["stdin", "getchar()", "char value", "putchar()"] },
            mistakes: ["Using scanf for every character.", "Forgetting to print a newline.", "Using char for getchar's EOF result.", "Using puts for one character."],
            understanding: ["I can read one character.", "I can write one character.", "I know getchar can return EOF."],
            miniQuiz: [
              mini("Which function reads one character?", ["getchar", "gets", "puts", "strlen"], 0, "getchar reads one character."),
              mini("Which function writes one character?", ["putchar", "puts", "scanf", "strcpy"], 0, "putchar writes one character."),
              mini("Why store getchar in int?", ["It can return EOF", "It creates a string", "It sorts", "It is required by puts"], 0, "EOF is an int value.")
            ]
          }
        ]
      },
      {
        id: "scanset-taxonomy",
        title: "Scansets and string taxonomy",
        topics: [
          {
            id: "scansets",
            title: "Scanset input",
            summary: "A scanset reads only the characters listed inside brackets.",
            learningGoals: ["Explain a scanset.", "Read uppercase letters only.", "Read a line with %[^\n]."],
            explanation: [
              "A scanf scanset is written as %[...]. It reads characters that belong to the listed set.",
              "The correct uppercase scanset is %[A-Z], not %[A-Z]s.",
              "A scanset starting with ^ reads until the listed character. %[^\n] reads until newline.",
              "Note: the original notes had an error here, corrected."
            ],
            analogy: "A scanset is a gate that lets only listed characters enter.",
            keyPoints: ["%[A-Z] reads uppercase letters.", "%[^\n] reads until newline.", "Scansets are case-sensitive.", "The format has no trailing s."],
            syntax: syntax("scanf(\"%[A-Z]\", str);\nscanf(\"%[^\\n]\", str);", [
              { label: "%[A-Z]", description: "Reads uppercase letters." },
              { label: "%[^\\n]", description: "Reads all characters except newline." },
              { label: "str", description: "The destination character array." }
            ]),
            example: {
              title: "Read a line with a scanset",
              code: `#include <stdio.h>
int main(void)
{
    char str[128];
    printf("Enter a string with spaces: ");
    scanf("%[^\\n]", str);
    printf("You entered: %s\\n", str);
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Start main.", "Open main.", "Create the destination.", "Prompt.", "Read until newline.", "Print the string.", "Return 0.", "Close main."],
              output: `Enter a string with spaces: Geeks For Geeks
You entered: Geeks For Geeks`
            },
            diagram: { type: "flow", nodes: ["Input characters", "In scanset?", "Store", "Stop at newline"] },
            mistakes: ["Writing %[A-Z]s.", "Using &str with scanf(\"%s\").", "Forgetting the newline character in the input buffer.", "Using a scanset larger than the array."],
            understanding: ["I can explain %[A-Z].", "I can explain %[^\n].", "I know no trailing s is used."],
            miniQuiz: [
              mini("Which format reads uppercase letters?", ["%[A-Z]", "%[A-Z]s", "%s[A-Z]", "%[A-Z]c"], 0, "Use %[A-Z]."),
              mini("What does %[^\n] read?", ["Until newline", "Only uppercase", "One character", "Nothing"], 0, "The ^ means exclude newline."),
              mini("Are scansets case-sensitive?", ["Yes", "No", "Only for digits", "Only for spaces"], 0, "Scansets are case-sensitive.")
            ]
          },
          {
            id: "string-taxonomy",
            title: "String taxonomy",
            summary: "C strings are variable-length character arrays delimited by '\\0'.",
            learningGoals: ["Compare C strings with Pascal strings.", "Explain variable length.", "Identify the delimiter."],
            explanation: [
              "C strings are variable-length and delimited by a zero character.",
              "A C string is maintained as an array of characters rather than a separate type.",
              "The array can hold a maximum number of characters, but the text length is found by the null terminator."
            ],
            analogy: "A C string's array is a parking row. The first empty marked space '\\0' tells where the text ends.",
            keyPoints: ["C uses char arrays.", "The delimiter is '\\0'.", "The array length is storage.", "The text length is before '\\0'."],
            syntax: syntax("char text[] = \"C\";\n// text[0]='C', text[1]='\\0'", [
              { label: "char array", description: "The storage representation." },
              { label: "\\0", description: "The delimiter." },
              { label: "variable length", description: "The text can be shorter than the array." }
            ]),
            example: {
              title: "Show a string's storage",
              code: `#include <stdio.h>
int main(void)
{
    char text[] = "C";
    printf("%c %d\\n", text[0], (int)text[1]);
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Start main.", "Open main.", "Create a two-character storage array.", "Print C and the integer zero.", "Return 0.", "Close main."],
              output: `C 0`
            },
            diagram: { type: "memory", cells: [{ index: "text[0]", value: "C" }, { index: "text[1]", value: "\\0" }] },
            mistakes: ["Thinking C has a separate string type.", "Using the array size as text length.", "Forgetting the delimiter.", "Using a fixed-length rule."],
            understanding: ["I can explain C string storage.", "I know the delimiter.", "I can distinguish storage size and text length."],
            miniQuiz: [
              mini("What is a C string?", ["A char array", "A separate type", "An integer", "A pointer only"], 0, "A C string is a char array."),
              mini("What delimiter ends a C string?", ["\\0", "\\n", " ", ","], 0, "\\0 is the delimiter."),
              mini("Is text length always array size?", ["No", "Yes", "Only for uppercase", "Only for digits"], 0, "Text length can be shorter than storage.")
            ]
          }
        ]
      },
      {
        id: "string-functions",
        title: "String and character functions",
        topics: [
          {
            id: "string-h-functions",
            title: "string.h functions",
            summary: "Use standard functions to copy, compare, concatenate, and measure strings.",
            learningGoals: ["Use strlen, strcpy, strcat, and strcmp.", "Explain sizeof versus strlen.", "Use bounded copy and compare functions."],
            explanation: [
              "string.h declares functions for string operations.",
              "strlen counts characters before '\\0'. sizeof counts the complete array storage.",
              "strcpy copies a string. strcat appends. strcmp compares.",
              "strncpy, strncat, and strncmp limit the number of characters.",
              "strdup is not ISO C and may require POSIX.",
              "Note: the original notes had an error here, corrected.",
              "strlwr and strupr are not standard C. Use tolower/toupper loops instead."
            ],
            analogy: "string.h functions are ready-made text tools. Each tool needs enough destination storage.",
            keyPoints: ["strlen counts text characters.", "sizeof counts bytes.", "strcpy needs enough destination storage.", "strcat appends to the first string."],
            syntax: syntax("strlen(s);\nstrcpy(dest, src);\nstrcat(dest, src);\nstrcmp(s1, s2);", [
              { label: "strlen", description: "Counts characters before '\\0'." },
              { label: "strcpy", description: "Copies one string." },
              { label: "strcat", description: "Appends one string." },
              { label: "strcmp", description: "Compares two strings." }
            ]),
            example: {
              title: "Length, copy, concatenate, compare",
              code: `#include <stdio.h>
#include <string.h>
int main(void)
{
    char a[20] = "Hello";
    char b[] = "World";
    char copy[20];
    strcpy(copy, a);
    strcat(a, b);
    printf("len=%zu size=%zu\\n", strlen(copy), sizeof(copy));
    printf("%s\\n", a);
    printf("compare=%d\\n", strcmp(copy, "Hello"));
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Include string.h.", "Start main.", "Open main.", "Create a.", "Create b.", "Create copy storage.", "Copy a into copy.", "Append b to a.", "Print strlen and sizeof.", "Print a.", "Compare copy with Hello.", "Return 0.", "Close main."],
              output: `len=5 size=20
HelloWorld
compare=0`
            },
            diagram: { type: "flow", nodes: ["Source string", "Destination storage", "string.h function", "Result"] },
            mistakes: ["Using sizeof for text length.", "Using strcpy with too-small destination.", "Forgetting to include string.h.", "Using non-standard strdup, strlwr, or strupr."],
            understanding: ["I can explain strlen versus sizeof.", "I can use strcpy and strcat.", "I can compare strings with strcmp."],
            miniQuiz: [
              mini("What does strlen count?", ["Characters before '\\0'", "All bytes", "Only uppercase", "The pointer size"], 0, "strlen counts text characters."),
              mini("What does sizeof count?", ["Array storage bytes", "Only text", "The pointer", "Only digits"], 0, "sizeof counts storage bytes."),
              mini("Which function copies a string?", ["strcpy", "strcmp", "strlen", "strchr"], 0, "strcpy copies.")
            ],
            visualizers: [
              {
                id: "strlen-visualizer",
                title: "strlen step by step",
                code: `i = 0;
while (s[i] != '\\0') i++;
return i;`,
                steps: [
                  { line: 1, values: { i: 0, "s[i]": "C" }, memory: [{ label: "0", value: "C" }, { label: "1", value: "a" }, { label: "2", value: "t" }, { label: "3", value: "\\0" }], explanation: "Start i at 0." },
                  { line: 2, values: { i: 1, "s[i]": "a" }, memory: [{ label: "1", value: "a" }], explanation: "s[0] is not '\\0', so increment." },
                  { line: 2, values: { i: 2, "s[i]": "t" }, memory: [{ label: "2", value: "t" }], explanation: "Continue." },
                  { line: 2, values: { i: 3, "s[i]": "\\0" }, memory: [{ label: "3", value: "\\0" }], explanation: "The null character stops the loop." },
                  { line: 3, values: { result: 3 }, memory: [], explanation: "The length is 3." }
                ]
              }
            ],
            tryIt: {
              type: "strlen",
              description: "Enter text to simulate strlen. The simulation counts characters before the end.",
              inputs: [{ name: "text", label: "Text", type: "text", default: "hello" }]
            }
          },
          {
            id: "ctype-h-functions",
            title: "ctype.h character functions",
            summary: "Test and convert characters using ctype.h.",
            learningGoals: ["Use isalpha, isdigit, isalnum.", "Use tolower and toupper.", "Pass unsigned char to ctype functions."],
            explanation: [
              "ctype.h provides character classification and conversion functions.",
              "isalnum tests letters or digits. isalpha tests letters. isdigit tests digits.",
              "tolower converts a letter to lowercase. toupper converts to uppercase.",
              "A character should be cast to unsigned char before passing to ctype functions."
            ],
            analogy: "ctype.h is a character inspection kit: one tool checks the type, another changes its case.",
            keyPoints: ["isalpha checks a letter.", "isdigit checks a digit.", "isalnum checks a letter or digit.", "tolower and toupper convert case."],
            syntax: syntax("if (isalpha(ch)) ...\nch = tolower(ch);", [
              { label: "isalpha", description: "True for an alphabetic character." },
              { label: "isdigit", description: "True for a decimal digit." },
              { label: "tolower", description: "Converts to lowercase." }
            ]),
            example: {
              title: "Classify and convert a character",
              code: `#include <stdio.h>
#include <ctype.h>
int main(void)
{
    int ch = getchar();
    if (isalpha((unsigned char)ch))
        putchar(toupper((unsigned char)ch));
    else
        putchar(ch);
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Include ctype.h.", "Start main.", "Open main.", "Read a character.", "Check if it is alphabetic.", "Convert to uppercase.", "Otherwise print the original character.", "Return 0.", "Close main."],
              output: `A`
            },
            diagram: { type: "flow", nodes: ["Read character", "isalpha?", "toupper", "putchar"] },
            mistakes: ["Passing a negative char value.", "Using tolower without ctype.h.", "Confusing isalpha and isalnum.", "Using a string function for one character."],
            understanding: ["I can classify a character.", "I can convert case.", "I know to cast to unsigned char."],
            miniQuiz: [
              mini("Which function tests a letter?", ["isalpha", "isdigit", "tolower", "toupper"], 0, "isalpha tests letters."),
              mini("Which function converts to lowercase?", ["tolower", "toupper", "isalpha", "isalnum"], 0, "tolower converts to lowercase."),
              mini("Why cast to unsigned char?", ["For safe ctype behavior", "To create a string", "To sort", "To print"], 0, "ctype functions expect an unsigned char value.")
            ]
          }
        ]
      },
      {
        id: "arrays-and-exercises",
        title: "Arrays of strings and exercises",
        topics: [
          {
            id: "arrays-of-strings",
            title: "Arrays of strings",
            summary: "A 2D char array stores fixed-width strings; a pointer array can save memory.",
            learningGoals: ["Declare a 2D character array.", "Use an array of char pointers.", "Explain memory waste."],
            explanation: [
              "An array of strings is a 2D array of characters. Every row is one string and ends with '\\0'.",
              "A 2D array gives every row the same column size. This can waste memory.",
              "An array of char pointers stores each string elsewhere and uses pointers to the first character.",
              "You cannot assign a new string directly to a row. Use strcpy."
            ],
            analogy: "A 2D char array is a table with equal-width rows. A pointer array is a row of address cards pointing to separate text.",
            keyPoints: ["char a[3][6] stores 3 strings of up to 5 characters.", "A pointer array uses char *a[].", "Use strcpy to replace a row.", "A pointer array can avoid fixed-width waste."],
            syntax: syntax("char rows[3][6] = {\"Black\", \"Blame\", \"Block\"};\nchar *ptrs[] = {\"HI\", \"UP\", \"AT\"};", [
              { label: "rows[3][6]", description: "Three fixed-width character rows." },
              { label: "char *ptrs[]", description: "An array of pointers to strings." },
              { label: "strcpy", description: "Copies a string into a row." }
            ]),
            example: {
              title: "Print an array of strings",
              code: `#include <stdio.h>
int main(void)
{
    char rows[3][6] = {"Black", "Blame", "Block"};
    for (int i = 0; i < 3; i++)
        printf("%s\\n", rows[i]);
    char *ptrs[] = {"HI", "UP", "AT"};
    for (int i = 0; i < 3; i++)
        printf("%s\\n", ptrs[i]);
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Start main.", "Open main.", "Create three fixed-width strings.", "Loop through rows.", "Print one row.", "Create an array of pointers.", "Loop through pointers.", "Print one string.", "Return 0.", "Close main."],
              output: `Black
Blame
Block
HI
UP
AT`
            },
            diagram: { type: "grid", rows: [["B", "l", "a", "c", "k", "\\0"], ["B", "l", "a", "m", "e", "\\0"]] },
            mistakes: ["Assigning Array[0] = \"Hello\" directly.", "Forgetting room for '\\0'.", "Using a fixed-width row for very different lengths.", "Using & with a string pointer array."],
            understanding: ["I can declare a 2D char array.", "I can declare a pointer array.", "I know strcpy replaces a row."],
            miniQuiz: [
              mini("Which declaration stores 3 fixed-width strings?", ["char a[3][6];", "char *a[3];", "char a[3];", "int a[3][6];"], 0, "A 2D char array stores fixed-width rows."),
              mini("Which declaration stores pointers?", ["char *a[]", "char a[][]", "int *a[]", "char a[5]"], 0, "char *a[] is an array of char pointers."),
              mini("How can a row be replaced?", ["strcpy", "strcmp", "strlen", "putchar"], 0, "strcpy copies a new string into the row.")
            ]
          },
          {
            id: "string-exercises",
            title: "Palindrome, length, concat, compare, and reverse",
            summary: "Combine loops and string functions to process text.",
            learningGoals: ["Check a palindrome.", "Find length without strlen.", "Concatenate and compare strings.", "Reverse a string."],
            explanation: [
              "A palindrome reads the same forward and backward.",
              "A loop can find length by stopping at '\\0'.",
              "Concatenation appends characters; comparison checks character order.",
              "Reverse swaps characters from both ends.",
              "The source palindrome example uses gets(). Use fgets() or a bounded input method.",
              "Note: the original notes had an error here, corrected."
            ],
            analogy: "Reversing a string is like swapping the first and last characters, then moving inward.",
            keyPoints: ["Use len / 2 for palindrome checks.", "Stop length loops at '\\0'.", "Reverse swaps i and len - i - 1.", "Use bounded input."],
            syntax: syntax("for (i = 0; i < len / 2; i++)\n    if (s[i] != s[len - i - 1]) ...", [
              { label: "len", description: "The text length." },
              { label: "i", description: "The left character index." },
              { label: "len - i - 1", description: "The matching right character index." }
            ]),
            example: {
              title: "Reverse a string",
              code: `#include <stdio.h>
#include <string.h>
int main(void)
{
    char s[] = "level";
    int left = 0;
    int right = (int)strlen(s) - 1;
    while (left < right) {
        char temp = s[left];
        s[left] = s[right];
        s[right] = temp;
        left++;
        right--;
    }
    printf("%s\\n", s);
    return 0;
}`,
              lineExplanations: ["Include stdio.h.", "Include string.h.", "Start main.", "Open main.", "Create the string.", "Start left at 0.", "Start right at the last character.", "Loop while left is before right.", "Save s[left].", "Move s[right] to left.", "Move temp to right.", "Move left inward.", "Move right inward.", "Print the reversed string.", "Return 0.", "Close main."],
              output: `level`
            },
            diagram: { type: "memory", cells: [{ index: "0", value: "l" }, { index: "1", value: "e" }, { index: "2", value: "v" }, { index: "3", value: "e" }, { index: "4", value: "l" }] },
            mistakes: ["Using gets().", "Swapping the null character.", "Using strlen on a non-null-terminated array.", "Forgetting to move both indexes."],
            understanding: ["I can check a palindrome.", "I can find length without strlen.", "I can reverse a string."],
            miniQuiz: [
              mini("What is a palindrome?", ["Same forward and backward", "A sorted string", "A pointer array", "A number"], 0, "A palindrome has the same characters in both directions."),
              mini("Which index matches i in a reverse?", ["len - i - 1", "i + 1", "0", "len"], 0, "The matching right index is len - i - 1."),
              mini("Which input method is safe for a line?", ["fgets", "gets", "scanf(\"%s\")", "putchar"], 0, "fgets is bounded.")
            ],
            visualizers: [
              {
                id: "string-reverse",
                title: "String reverse",
                code: `left = 0;
right = len - 1;
swap(s[left], s[right]);
left++;
right--;`,
                steps: [
                  { line: 1, values: { left: 0, right: 4 }, memory: [{ label: "0", value: "l" }, { label: "1", value: "e" }, { label: "2", value: "v" }, { label: "3", value: "e" }, { label: "4", value: "l" }], explanation: "Start at both ends." },
                  { line: 3, values: { left: 0, right: 4 }, memory: [{ label: "0", value: "l" }, { label: "4", value: "l" }], explanation: "The end characters are already equal." },
                  { line: 4, values: { left: 1, right: 3 }, memory: [{ label: "1", value: "e" }, { label: "3", value: "e" }], explanation: "Move inward." },
                  { line: 3, values: { left: 1, right: 3 }, memory: [{ label: "1", value: "e" }, { label: "3", value: "e" }], explanation: "The middle pair is equal." },
                  { line: 4, values: { left: 2, right: 2 }, memory: [{ label: "2", value: "v" }], explanation: "The indexes meet at the middle." }
                ]
              }
            ],
            tryIt: {
              type: "string-reverse",
              description: "Enter text to simulate reversing it.",
              inputs: [{ name: "text", label: "Text", type: "text", default: "hello" }]
            }
          }
        ]
      }
    ],
    questionBank: [
      {
        id: "m5-q1",
        question: "Define a string in C programming. Explain how strings are represented using character arrays with suitable examples.",
        marks: 8,
        answer: {
          definition: "A C string is a character array terminated by '\\0'.",
          syntax: "char name[] = \"C\";",
          program: `#include <stdio.h>
int main(void) {
    char s[] = "C";
    printf("%s\\n", s);
    return 0;
}`,
          output: `C`,
          conclusion: "The array contains C and a trailing '\\0'."
        }
      },
      {
        id: "m5-q2",
        question: "Write a C program to read a string from the user, find its length, and reverse the string. Display both the original and reversed string.",
        marks: 8,
        answer: {
          definition: "strlen finds the text length, and a two-index loop reverses the characters.",
          syntax: "while (left < right) swap(s[left], s[right]);",
          program: `#include <stdio.h>
#include <string.h>
int main(void) {
    char s[100];
    fgets(s, sizeof(s), stdin);
    s[strcspn(s, "\\n")] = '\\0';
    printf("Original: %s\\n", s);
    int l = 0, r = (int)strlen(s)-1;
    while (l < r) {
        char t=s[l]; s[l]=s[r]; s[r]=t;
        l++; r--;
    }
    printf("Reversed: %s\\n", s);
    return 0;
}`,
          output: `Original: hello\nReversed: olleh`,
          conclusion: "The program keeps the original text in the output and reverses the same array."
        }
      },
      {
        id: "m5-q3",
        question: "Differentiate between the sizeof() operator and strlen() function with suitable examples.",
        marks: 8,
        answer: {
          definition: "sizeof returns storage bytes; strlen returns characters before '\\0'.",
          syntax: "sizeof(array);\nstrlen(array);",
          program: `#include <stdio.h>
#include <string.h>
int main(void) {
    char s[]="Hello";
    printf("strlen=%zu\\n", strlen(s));
    printf("sizeof=%zu\\n", sizeof(s));
    return 0;
}`,
          output: `strlen=5\nsizeof=6`,
          conclusion: "sizeof includes the null character; strlen does not."
        }
      },
      {
        id: "m5-q4",
        question: "Write a C program to concatenate and compare two given strings, for example, \"Hello\" and \"World\".",
        marks: 8,
        answer: {
          definition: "strcat appends one string; strcmp compares two strings.",
          syntax: "strcat(dest, src);\nstrcmp(s1, s2);",
          program: `#include <stdio.h>
#include <string.h>
int main(void) {
    char a[20]="Hello", b[]="World";
    strcat(a,b);
    printf("%s\\n", a);
    printf("%d\\n", strcmp(a,"Hello"));
    return 0;
}`,
          output: `HelloWorld\n1`,
          conclusion: "The destination is large enough for the combined text."
        }
      },
      {
        id: "m5-q5",
        question: "Write a C program to read and display strings and individual characters using appropriate input and output functions.",
        marks: 8,
        answer: {
          definition: "scanf and fgets read strings; getchar reads a character; puts and putchar display them.",
          syntax: "fgets(s, sizeof(s), stdin);\nint ch = getchar();",
          program: `#include <stdio.h>
int main(void) {
    char s[30];
    fgets(s,sizeof(s),stdin);
    puts(s);
    int ch=getchar();
    putchar(ch);
    return 0;
}`,
          output: `The entered string and character are displayed.`,
          conclusion: "String and character input/output functions are used separately."
        }
      },
      {
        id: "m5-q6",
        question: "Write a C program to read a string containing spaces using the scanset (%[^\\n]) in scanf(), demonstrating the functionality of gets().",
        marks: 8,
        answer: {
          definition: "A scanset can read until newline. gets is removed, so the bounded scanset is safer.",
          syntax: "scanf(\"%[^\\n]\", str);",
          program: `#include <stdio.h>
int main(void) {
    char str[128];
    printf("Enter a string: ");
    scanf("%[^\\n]", str);
    printf("You entered: %s\\n", str);
    return 0;
}`,
          output: `You entered: C programming`,
          conclusion: "The scanset reads spaces until newline."
        }
      },
      {
        id: "m5-q7",
        question: "List and explain commonly used character handling functions in ctype.h with suitable examples.",
        marks: 8,
        answer: {
          definition: "ctype.h classifies and converts characters.",
          syntax: "isalnum(ch); isalpha(ch); isdigit(ch); tolower(ch); toupper(ch);",
          program: `#include <stdio.h>
#include <ctype.h>
int main(void) {
    int ch='A';
    printf("%d %d %d\\n", isalpha(ch), isdigit(ch), isalnum(ch));
    printf("%c\\n", tolower(ch));
    return 0;
}`,
          output: `1 0 1\na`,
          conclusion: "ctype.h provides classification and case conversion."
        }
      },
      {
        id: "m5-q8",
        question: "List and explain commonly used string manipulation functions with suitable programs and examples.",
        marks: 8,
        answer: {
          definition: "string.h provides copy, compare, concatenate, length, search, and token functions.",
          syntax: "strcpy(); strcmp(); strcat(); strlen(); strchr(); strstr();",
          program: `#include <stdio.h>
#include <string.h>
int main(void) {
    char a[20]="Hello", b[]="World";
    strcat(a,b);
    printf("%s %zu %d\\n", a, strlen(a), strcmp(a,"Hello"));
    return 0;
}`,
          output: `HelloWorld 10 1`,
          conclusion: "The standard functions perform common text operations."
        }
      }
    ],
    quiz: [
      { id: "m5-quiz-1", question: "What terminates a C string?", options: ["\\0", "\\n", " ", ","], answer: 0, explanation: "The null character terminates a C string." },
      { id: "m5-quiz-2", question: "How much storage does \"hello\" need?", options: ["5", "6", "4", "10"], answer: 1, explanation: "Five characters plus '\\0' need 6 bytes." },
      { id: "m5-quiz-3", question: "Which function reads a bounded line?", options: ["gets", "fgets", "putchar", "strlen"], answer: 1, explanation: "fgets is bounded." },
      { id: "m5-quiz-4", question: "What is the correct stream?", options: ["stdin", "stdlin", "stdout", "stderr"], answer: 0, explanation: "stdin is standard input." },
      { id: "m5-quiz-5", question: "Which format reads uppercase letters?", options: ["%[A-Z]", "%[A-Z]s", "%s[A-Z]", "%[A-Z]c"], answer: 0, explanation: "Use %[A-Z]." },
      { id: "m5-quiz-6", question: "What does %[^\n] read?", options: ["Until newline", "Only uppercase", "One character", "Nothing"], answer: 0, explanation: "The ^ excludes newline." },
      { id: "m5-quiz-7", question: "What does strlen count?", options: ["Characters before '\\0'", "All bytes", "Only uppercase", "Pointer bytes"], answer: 0, explanation: "strlen counts text characters." },
      { id: "m5-quiz-8", question: "What does sizeof count?", options: ["Array storage bytes", "Only text", "Pointer size", "Only digits"], answer: 0, explanation: "sizeof counts storage bytes." },
      { id: "m5-quiz-9", question: "Which function copies a string?", options: ["strcpy", "strcmp", "strlen", "strchr"], answer: 0, explanation: "strcpy copies." },
      { id: "m5-quiz-10", question: "Which function tests a letter?", options: ["isalpha", "isdigit", "tolower", "toupper"], answer: 0, explanation: "isalpha tests letters." },
      { id: "m5-quiz-11", question: "Which function converts to lowercase?", options: ["tolower", "toupper", "isalpha", "isalnum"], answer: 0, explanation: "tolower converts to lowercase." },
      { id: "m5-quiz-12", question: "Which declaration stores 3 fixed-width strings?", options: ["char a[3][6];", "char *a[3];", "char a[3];", "int a[3][6];"], answer: 0, explanation: "A 2D char array stores fixed-width rows." },
      { id: "m5-quiz-13", question: "Which declaration stores pointers?", options: ["char *a[]", "char a[][]", "int *a[]", "char a[5]"], answer: 0, explanation: "char *a[] is an array of pointers." },
      { id: "m5-quiz-14", question: "What is a palindrome?", options: ["Same forward and backward", "A sorted string", "A pointer array", "A number"], answer: 0, explanation: "A palindrome reads the same in both directions." },
      { id: "m5-quiz-15", question: "Find the bug: char s[5]=\"hello\";", options: ["Use char s[6]", "Use int", "Use %d", "No bug"], answer: 0, explanation: "The array needs room for '\\0'." }
    ],
    labPrograms: [],
    quickRevision: [
      { title: "String declaration", code: "char s[] = \"hello\";" },
      { title: "Read a line", code: "fgets(s, sizeof(s), stdin);" },
      { title: "Scanset", code: "scanf(\"%[^\\n]\", s);" },
      { title: "strlen vs sizeof", items: ["strlen counts characters before '\\0'.", "sizeof counts array storage bytes."] },
      { title: "string.h", code: "strcpy(d,s);\nstrcat(d,s);\nstrcmp(s1,s2);\nstrlen(s);" },
      { title: "ctype.h", code: "isalpha(ch);\nisdigit(ch);\ntolower(ch);\ntoupper(ch);" },
      { title: "Reverse", code: "while (left < right) {\n    swap(s[left], s[right]);\n    left++; right--;\n}" },
      { title: "Array of strings", code: "char rows[3][6];\nchar *ptrs[] = {\"HI\", \"UP\"};" }
    ]
  };
})();
