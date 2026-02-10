import { SheetData } from "./types";

export const sampleData: SheetData = {
  sheetName: "Striver SDE Sheet",
  topics: [
    {
      id: "topic-1",
      name: "Arrays",
      subTopics: [
        {
          id: "sub-1-1",
          name: "Array Basics",
          questions: [
            { id: "q-1", title: "Set Matrix Zeroes", difficulty: "Medium", link: "https://leetcode.com/problems/set-matrix-zeroes/", videoLink: "https://www.youtube.com/watch?v=M65xBewcqcI", platform: "LeetCode", tags: ["Arrays", "HashMap and Set"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-2", title: "Pascal's Triangle", difficulty: "Easy", link: "https://leetcode.com/problems/pascals-triangle/", videoLink: "https://www.youtube.com/watch?v=6FLvhQjZqvM", platform: "LeetCode", tags: ["Arrays", "Dynamic Programming"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-3", title: "Next Permutation", difficulty: "Medium", link: "https://leetcode.com/problems/next-permutation/", videoLink: "https://www.youtube.com/watch?v=LuLCLgMElus", platform: "LeetCode", tags: ["Arrays", "Two Pointers"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-4", title: "Kadane's Algorithm", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-subarray/", videoLink: "https://www.youtube.com/watch?v=w_KEocd__20", platform: "LeetCode", tags: ["Arrays", "Dynamic Programming"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-5", title: "Sort an array of 0's, 1's and 2's", difficulty: "Medium", link: "https://leetcode.com/problems/sort-colors/", videoLink: "https://www.youtube.com/watch?v=tp8JIuCXBaU", platform: "LeetCode", tags: ["Arrays", "Two Pointers", "Sorting"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
        {
          id: "sub-1-2",
          name: "Array Advanced",
          questions: [
            { id: "q-6", title: "Stock Buy and Sell", difficulty: "Easy", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", videoLink: "https://www.youtube.com/watch?v=1pkOgXD63yU", platform: "LeetCode", tags: ["Arrays", "Dynamic Programming"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-7", title: "Rotate Matrix", difficulty: "Medium", link: "https://leetcode.com/problems/rotate-image/", videoLink: "https://www.youtube.com/watch?v=Y72QeX0Efxw", platform: "LeetCode", tags: ["Arrays", "Matrix"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-8", title: "Merge Overlapping Intervals", difficulty: "Medium", link: "https://leetcode.com/problems/merge-intervals/", videoLink: "https://www.youtube.com/watch?v=2JzRBPFYbKE", platform: "LeetCode", tags: ["Arrays", "Sorting"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-9", title: "Merge Sorted Arrays", difficulty: "Easy", link: "https://leetcode.com/problems/merge-sorted-array/", videoLink: "https://www.youtube.com/watch?v=P1Ic85RarKY", platform: "LeetCode", tags: ["Arrays", "Two Pointers"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-10", title: "Find Duplicate in Array", difficulty: "Medium", link: "https://leetcode.com/problems/find-the-duplicate-number/", videoLink: "https://www.youtube.com/watch?v=32Ll35mhWg0", platform: "LeetCode", tags: ["Arrays", "Binary Search"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
      ],
    },
    {
      id: "topic-2",
      name: "Linked List",
      subTopics: [
        {
          id: "sub-2-1",
          name: "Singly Linked List",
          questions: [
            { id: "q-11", title: "Reverse a Linked List", difficulty: "Easy", link: "https://leetcode.com/problems/reverse-linked-list/", videoLink: "https://www.youtube.com/watch?v=iRtLEoL-r-g", platform: "LeetCode", tags: ["Linked List"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-12", title: "Middle of Linked List", difficulty: "Easy", link: "https://leetcode.com/problems/middle-of-the-linked-list/", videoLink: "https://www.youtube.com/watch?v=A2_ldqM4QcY", platform: "LeetCode", tags: ["Linked List", "Two Pointers"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-13", title: "Merge Two Sorted Lists", difficulty: "Easy", link: "https://leetcode.com/problems/merge-two-sorted-lists/", videoLink: "https://www.youtube.com/watch?v=Xb4slcp1U38", platform: "LeetCode", tags: ["Linked List"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-14", title: "Remove Nth Node From End", difficulty: "Medium", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/", videoLink: "https://www.youtube.com/watch?v=3kMKYQ2wNIU", platform: "LeetCode", tags: ["Linked List", "Two Pointers"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-15", title: "Add Two Numbers as Linked List", difficulty: "Medium", link: "https://leetcode.com/problems/add-two-numbers/", videoLink: "https://www.youtube.com/watch?v=wgFPrzTjm7s", platform: "LeetCode", tags: ["Linked List", "Math"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
        {
          id: "sub-2-2",
          name: "Linked List Advanced",
          questions: [
            { id: "q-16", title: "Detect Cycle in Linked List", difficulty: "Easy", link: "https://leetcode.com/problems/linked-list-cycle/", videoLink: "https://www.youtube.com/watch?v=wiOo4DC5GGA", platform: "LeetCode", tags: ["Linked List", "Two Pointers"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-17", title: "Flatten a Linked List", difficulty: "Medium", link: "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/", videoLink: "https://www.youtube.com/watch?v=ysytSSXpAI0", platform: "LeetCode", tags: ["Linked List"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-18", title: "Intersection of Two Linked Lists", difficulty: "Easy", link: "https://leetcode.com/problems/intersection-of-two-linked-lists/", videoLink: "https://www.youtube.com/watch?v=u4FWXfgS8jw", platform: "LeetCode", tags: ["Linked List", "Two Pointers"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-19", title: "Palindrome Linked List", difficulty: "Easy", link: "https://leetcode.com/problems/palindrome-linked-list/", videoLink: "https://www.youtube.com/watch?v=yOzXms1J6Nk", platform: "LeetCode", tags: ["Linked List", "Two Pointers"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-20", title: "Reverse Nodes in k-Group", difficulty: "Hard", link: "https://leetcode.com/problems/reverse-nodes-in-k-group/", videoLink: "https://www.youtube.com/watch?v=Of0HPkk3JgI", platform: "LeetCode", tags: ["Linked List", "Recursion"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
      ],
    },
    {
      id: "topic-3",
      name: "Greedy Algorithm",
      subTopics: [
        {
          id: "sub-3-1",
          name: "Greedy Basics",
          questions: [
            { id: "q-21", title: "N Meetings in One Room", difficulty: "Easy", link: "https://practice.geeksforgeeks.org/problems/n-meetings-in-one-room-1587115620/1", videoLink: "https://www.youtube.com/watch?v=II6ziNnub1Q", platform: "GeeksforGeeks", tags: ["Greedy", "Sorting"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-22", title: "Minimum Platforms", difficulty: "Medium", link: "https://practice.geeksforgeeks.org/problems/minimum-platforms-1587115620/1", videoLink: "https://www.youtube.com/watch?v=dxVcMDI7vyI", platform: "GeeksforGeeks", tags: ["Greedy", "Sorting"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-23", title: "Job Sequencing Problem", difficulty: "Medium", link: "https://practice.geeksforgeeks.org/problems/job-sequencing-problem-1587115620/1", videoLink: "https://www.youtube.com/watch?v=LjPx4wQaRIs", platform: "GeeksforGeeks", tags: ["Greedy", "Sorting"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-24", title: "Fractional Knapsack", difficulty: "Medium", link: "https://practice.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1", videoLink: "https://www.youtube.com/watch?v=F_DDzYnxO14", platform: "GeeksforGeeks", tags: ["Greedy"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-25", title: "Activity Selection", difficulty: "Easy", link: "https://practice.geeksforgeeks.org/problems/activity-selection-1587115620/1", videoLink: "https://www.youtube.com/watch?v=DHtMEPJ9MGQ", platform: "GeeksforGeeks", tags: ["Greedy", "Sorting"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
      ],
    },
    {
      id: "topic-4",
      name: "Recursion & Backtracking",
      subTopics: [
        {
          id: "sub-4-1",
          name: "Recursion",
          questions: [
            { id: "q-26", title: "Subset Sums", difficulty: "Easy", link: "https://practice.geeksforgeeks.org/problems/subset-sums2234/1", videoLink: "https://www.youtube.com/watch?v=rYkfBRtMJr8", platform: "GeeksforGeeks", tags: ["Recursion", "Arrays"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-27", title: "Subset II", difficulty: "Medium", link: "https://leetcode.com/problems/subsets-ii/", videoLink: "https://www.youtube.com/watch?v=RIn3gOkbhQE", platform: "LeetCode", tags: ["Recursion", "Backtracking"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-28", title: "Combination Sum", difficulty: "Medium", link: "https://leetcode.com/problems/combination-sum/", videoLink: "https://www.youtube.com/watch?v=OyZFFqQtu98", platform: "LeetCode", tags: ["Recursion", "Backtracking"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-29", title: "Combination Sum II", difficulty: "Medium", link: "https://leetcode.com/problems/combination-sum-ii/", videoLink: "https://www.youtube.com/watch?v=G1fRTGRxXU8", platform: "LeetCode", tags: ["Recursion", "Backtracking"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-30", title: "Palindrome Partitioning", difficulty: "Medium", link: "https://leetcode.com/problems/palindrome-partitioning/", videoLink: "https://www.youtube.com/watch?v=WBgsABoClE0", platform: "LeetCode", tags: ["Recursion", "Backtracking", "Dynamic Programming"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
        {
          id: "sub-4-2",
          name: "Backtracking",
          questions: [
            { id: "q-31", title: "N-Queens", difficulty: "Hard", link: "https://leetcode.com/problems/n-queens/", videoLink: "https://www.youtube.com/watch?v=i05Ju7AftcM", platform: "LeetCode", tags: ["Backtracking"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-32", title: "Sudoku Solver", difficulty: "Hard", link: "https://leetcode.com/problems/sudoku-solver/", videoLink: "https://www.youtube.com/watch?v=FWAIf_EVUKE", platform: "LeetCode", tags: ["Backtracking", "Matrix"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-33", title: "M Coloring Problem", difficulty: "Medium", link: "https://practice.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1", videoLink: "https://www.youtube.com/watch?v=wuVwUK25Rfc", platform: "GeeksforGeeks", tags: ["Backtracking", "Graphs"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-34", title: "Rat in a Maze", difficulty: "Medium", link: "https://practice.geeksforgeeks.org/problems/rat-in-a-maze-problem/1", videoLink: "https://www.youtube.com/watch?v=bLGZhJlt98Q", platform: "GeeksforGeeks", tags: ["Backtracking", "Matrix"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-35", title: "Word Break", difficulty: "Medium", link: "https://leetcode.com/problems/word-break/", videoLink: "https://www.youtube.com/watch?v=Sx9NNgInc3A", platform: "LeetCode", tags: ["Backtracking", "Dynamic Programming"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
      ],
    },
    {
      id: "topic-5",
      name: "Binary Search",
      subTopics: [
        {
          id: "sub-5-1",
          name: "1D Binary Search",
          questions: [
            { id: "q-36", title: "Nth Root of a Number", difficulty: "Easy", link: "https://practice.geeksforgeeks.org/problems/find-nth-root-of-m5843/1", videoLink: "https://www.youtube.com/watch?v=WjpswYrS2nY", platform: "GeeksforGeeks", tags: ["Binary Search", "Math"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-37", title: "Median of Two Sorted Arrays", difficulty: "Hard", link: "https://leetcode.com/problems/median-of-two-sorted-arrays/", videoLink: "https://www.youtube.com/watch?v=F9c7LpRZWVQ", platform: "LeetCode", tags: ["Binary Search", "Arrays"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-38", title: "Single Element in Sorted Array", difficulty: "Medium", link: "https://leetcode.com/problems/single-element-in-a-sorted-array/", videoLink: "https://www.youtube.com/watch?v=AZOmHuHadxQ", platform: "LeetCode", tags: ["Binary Search"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-39", title: "Search in Rotated Sorted Array", difficulty: "Medium", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/", videoLink: "https://www.youtube.com/watch?v=r3pMQ8-Ad5s", platform: "LeetCode", tags: ["Binary Search", "Arrays"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
      ],
    },
    {
      id: "topic-6",
      name: "Stacks & Queues",
      subTopics: [
        {
          id: "sub-6-1",
          name: "Stack Problems",
          questions: [
            { id: "q-40", title: "Valid Parentheses", difficulty: "Easy", link: "https://leetcode.com/problems/valid-parentheses/", videoLink: "https://www.youtube.com/watch?v=wkDfsKijrZ8", platform: "LeetCode", tags: ["Stack", "Strings"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-41", title: "Next Greater Element", difficulty: "Medium", link: "https://leetcode.com/problems/next-greater-element-i/", videoLink: "https://www.youtube.com/watch?v=Du881K7Jtk8", platform: "LeetCode", tags: ["Stack", "Arrays"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-42", title: "Sort a Stack", difficulty: "Medium", link: "https://practice.geeksforgeeks.org/problems/sort-a-stack/1", videoLink: "https://www.youtube.com/watch?v=MOGBRkkOhkY", platform: "GeeksforGeeks", tags: ["Stack", "Recursion"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-43", title: "Largest Rectangle in Histogram", difficulty: "Hard", link: "https://leetcode.com/problems/largest-rectangle-in-histogram/", videoLink: "https://www.youtube.com/watch?v=X0X6G-eWgQ8", platform: "LeetCode", tags: ["Stack", "Arrays"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
        {
          id: "sub-6-2",
          name: "Queue Problems",
          questions: [
            { id: "q-44", title: "Sliding Window Maximum", difficulty: "Hard", link: "https://leetcode.com/problems/sliding-window-maximum/", videoLink: "https://www.youtube.com/watch?v=CZQGRp93K4k", platform: "LeetCode", tags: ["Queue", "Sliding Window"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-45", title: "Implement Min Stack", difficulty: "Medium", link: "https://leetcode.com/problems/min-stack/", videoLink: "https://www.youtube.com/watch?v=V09NfaGDyEE", platform: "LeetCode", tags: ["Stack", "Design"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-46", title: "Rotten Oranges", difficulty: "Medium", link: "https://leetcode.com/problems/rotting-oranges/", videoLink: "https://www.youtube.com/watch?v=yf3oUhkvqA0", platform: "LeetCode", tags: ["Queue", "BFS", "Matrix"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-47", title: "LRU Cache", difficulty: "Medium", link: "https://leetcode.com/problems/lru-cache/", videoLink: "https://www.youtube.com/watch?v=xDEuM5qa0zg", platform: "LeetCode", tags: ["Design", "HashMap"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
      ],
    },
    {
      id: "topic-7",
      name: "Binary Trees",
      subTopics: [
        {
          id: "sub-7-1",
          name: "Tree Traversals",
          questions: [
            { id: "q-48", title: "Inorder Traversal", difficulty: "Easy", link: "https://leetcode.com/problems/binary-tree-inorder-traversal/", videoLink: "https://www.youtube.com/watch?v=Z_NEgBgbRVI", platform: "LeetCode", tags: ["Trees", "DFS"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-49", title: "Preorder Traversal", difficulty: "Easy", link: "https://leetcode.com/problems/binary-tree-preorder-traversal/", videoLink: "https://www.youtube.com/watch?v=RlUu72JrOCQ", platform: "LeetCode", tags: ["Trees", "DFS"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-50", title: "Postorder Traversal", difficulty: "Easy", link: "https://leetcode.com/problems/binary-tree-postorder-traversal/", videoLink: "https://www.youtube.com/watch?v=COQOU6klsBg", platform: "LeetCode", tags: ["Trees", "DFS"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-51", title: "Level Order Traversal", difficulty: "Medium", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/", videoLink: "https://www.youtube.com/watch?v=EoAsWbO7sqg", platform: "LeetCode", tags: ["Trees", "BFS"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-52", title: "Maximum Depth of Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", videoLink: "https://www.youtube.com/watch?v=hTM3phVI6YQ", platform: "LeetCode", tags: ["Trees", "DFS"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
        {
          id: "sub-7-2",
          name: "Tree Problems",
          questions: [
            { id: "q-53", title: "Diameter of Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/diameter-of-binary-tree/", videoLink: "https://www.youtube.com/watch?v=Rezetez59Nk", platform: "LeetCode", tags: ["Trees", "DFS"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-54", title: "Balanced Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/balanced-binary-tree/", videoLink: "https://www.youtube.com/watch?v=Yt50Jfbd8Po", platform: "LeetCode", tags: ["Trees", "DFS"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-55", title: "Lowest Common Ancestor", difficulty: "Medium", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", videoLink: "https://www.youtube.com/watch?v=_-QHfMDde90", platform: "LeetCode", tags: ["Trees", "DFS"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-56", title: "Same Tree", difficulty: "Easy", link: "https://leetcode.com/problems/same-tree/", videoLink: "https://www.youtube.com/watch?v=BhuvF_-PWS0", platform: "LeetCode", tags: ["Trees", "DFS"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-57", title: "Zigzag Level Order Traversal", difficulty: "Medium", link: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/", videoLink: "https://www.youtube.com/watch?v=3OXWEdlIGl4", platform: "LeetCode", tags: ["Trees", "BFS"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
      ],
    },
    {
      id: "topic-8",
      name: "Dynamic Programming",
      subTopics: [
        {
          id: "sub-8-1",
          name: "1D DP",
          questions: [
            { id: "q-58", title: "Climbing Stairs", difficulty: "Easy", link: "https://leetcode.com/problems/climbing-stairs/", videoLink: "https://www.youtube.com/watch?v=Y0lT9Fck7qI", platform: "LeetCode", tags: ["Dynamic Programming"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-59", title: "House Robber", difficulty: "Medium", link: "https://leetcode.com/problems/house-robber/", videoLink: "https://www.youtube.com/watch?v=GrMBfJNk_NY", platform: "LeetCode", tags: ["Dynamic Programming"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-60", title: "Coin Change", difficulty: "Medium", link: "https://leetcode.com/problems/coin-change/", videoLink: "https://www.youtube.com/watch?v=myPeWb3Y68A", platform: "LeetCode", tags: ["Dynamic Programming"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-61", title: "Longest Increasing Subsequence", difficulty: "Medium", link: "https://leetcode.com/problems/longest-increasing-subsequence/", videoLink: "https://www.youtube.com/watch?v=ekcwMsSIzVc", platform: "LeetCode", tags: ["Dynamic Programming", "Binary Search"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
        {
          id: "sub-8-2",
          name: "2D DP",
          questions: [
            { id: "q-62", title: "0/1 Knapsack", difficulty: "Medium", link: "https://practice.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1", videoLink: "https://www.youtube.com/watch?v=GqOmJHQZivw", platform: "GeeksforGeeks", tags: ["Dynamic Programming"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-63", title: "Edit Distance", difficulty: "Medium", link: "https://leetcode.com/problems/edit-distance/", videoLink: "https://www.youtube.com/watch?v=fJaKO8FbDdo", platform: "LeetCode", tags: ["Dynamic Programming", "Strings"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-64", title: "Longest Common Subsequence", difficulty: "Medium", link: "https://leetcode.com/problems/longest-common-subsequence/", videoLink: "https://www.youtube.com/watch?v=NPZn9jBrX8U", platform: "LeetCode", tags: ["Dynamic Programming", "Strings"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-65", title: "Matrix Chain Multiplication", difficulty: "Hard", link: "https://practice.geeksforgeeks.org/problems/matrix-chain-multiplication0303/1", videoLink: "https://www.youtube.com/watch?v=vRVfmbCFW7Y", platform: "GeeksforGeeks", tags: ["Dynamic Programming"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
      ],
    },
    {
      id: "topic-9",
      name: "Graphs",
      subTopics: [
        {
          id: "sub-9-1",
          name: "Graph Traversal",
          questions: [
            { id: "q-66", title: "BFS of Graph", difficulty: "Easy", link: "https://practice.geeksforgeeks.org/problems/bfs-traversal-of-graph/1", videoLink: "https://www.youtube.com/watch?v=UeE67iCK2lQ", platform: "GeeksforGeeks", tags: ["Graphs", "BFS"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-67", title: "DFS of Graph", difficulty: "Easy", link: "https://practice.geeksforgeeks.org/problems/depth-first-traversal-for-a-graph/1", videoLink: "https://www.youtube.com/watch?v=Qzf1a--rhp8", platform: "GeeksforGeeks", tags: ["Graphs", "DFS"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-68", title: "Number of Islands", difficulty: "Medium", link: "https://leetcode.com/problems/number-of-islands/", videoLink: "https://www.youtube.com/watch?v=muncqlKJrH0", platform: "LeetCode", tags: ["Graphs", "BFS", "DFS"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-69", title: "Clone Graph", difficulty: "Medium", link: "https://leetcode.com/problems/clone-graph/", videoLink: "https://www.youtube.com/watch?v=f2EfGComRKM", platform: "LeetCode", tags: ["Graphs", "DFS"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
        {
          id: "sub-9-2",
          name: "Shortest Path",
          questions: [
            { id: "q-70", title: "Dijkstra's Algorithm", difficulty: "Medium", link: "https://practice.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1", videoLink: "https://www.youtube.com/watch?v=V6H1qAeB-l4", platform: "GeeksforGeeks", tags: ["Graphs", "Shortest Path"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-71", title: "Bellman Ford", difficulty: "Medium", link: "https://practice.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/1", videoLink: "https://www.youtube.com/watch?v=FtN3BYH2Zes", platform: "GeeksforGeeks", tags: ["Graphs", "Shortest Path"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-72", title: "Topological Sort", difficulty: "Medium", link: "https://practice.geeksforgeeks.org/problems/topological-sort/1", videoLink: "https://www.youtube.com/watch?v=5lZ0iJMrUMk", platform: "GeeksforGeeks", tags: ["Graphs", "DFS"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
      ],
    },
    {
      id: "topic-10",
      name: "Strings",
      subTopics: [
        {
          id: "sub-10-1",
          name: "String Basics",
          questions: [
            { id: "q-73", title: "Reverse Words in a String", difficulty: "Medium", link: "https://leetcode.com/problems/reverse-words-in-a-string/", videoLink: "https://www.youtube.com/watch?v=vhnRAojfEIA", platform: "LeetCode", tags: ["Strings", "Two Pointers"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-74", title: "Longest Palindromic Substring", difficulty: "Medium", link: "https://leetcode.com/problems/longest-palindromic-substring/", videoLink: "https://www.youtube.com/watch?v=XYQecbcd6_c", platform: "LeetCode", tags: ["Strings", "Dynamic Programming"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-75", title: "Roman to Integer", difficulty: "Easy", link: "https://leetcode.com/problems/roman-to-integer/", videoLink: "https://www.youtube.com/watch?v=3jdxYj3DD98", platform: "LeetCode", tags: ["Strings", "Math"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-76", title: "String to Integer (atoi)", difficulty: "Medium", link: "https://leetcode.com/problems/string-to-integer-atoi/", videoLink: "https://www.youtube.com/watch?v=DW1PN6PF8XE", platform: "LeetCode", tags: ["Strings"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-77", title: "Longest Common Prefix", difficulty: "Easy", link: "https://leetcode.com/problems/longest-common-prefix/", videoLink: "https://www.youtube.com/watch?v=0sWShKIJoo4", platform: "LeetCode", tags: ["Strings"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
        {
          id: "sub-10-2",
          name: "Pattern Matching",
          questions: [
            { id: "q-78", title: "KMP Algorithm", difficulty: "Hard", link: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/", videoLink: "https://www.youtube.com/watch?v=JoF0Z7nVSrA", platform: "LeetCode", tags: ["Strings", "Pattern Matching"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-79", title: "Minimum Window Substring", difficulty: "Hard", link: "https://leetcode.com/problems/minimum-window-substring/", videoLink: "https://www.youtube.com/watch?v=jSto0O4AJbM", platform: "LeetCode", tags: ["Strings", "Sliding Window"], isCompleted: false, isFavorited: false, notes: "" },
            { id: "q-80", title: "Rabin Karp Algorithm", difficulty: "Medium", link: "https://practice.geeksforgeeks.org/problems/search-pattern-rabin-karp-algorithm0444/1", videoLink: "https://www.youtube.com/watch?v=qQ8vS2btsxI", platform: "GeeksforGeeks", tags: ["Strings", "Pattern Matching"], isCompleted: false, isFavorited: false, notes: "" },
          ],
        },
      ],
    },
  ],
};
