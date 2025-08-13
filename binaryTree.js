class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}


class BinaryTree {
    constructor() {
        this.root = null
    }

    buildTreeHelper(arr, start, end) {
        if(start > end) {
            return null;
        }
        // find the middle element
        const mid = Math.floor((start + end) / 2);

        
        const node = new Node(arr[mid]);
        console.log(`Creating node with value: ${node.data} at index: ${mid}`)
        // set the root of the tree to the new node
        this.root = node;

        node.left = this.buildTreeHelper(arr, start, mid - 1);
        node.right = this.buildTreeHelper(arr, mid + 1, end);

        return node
    }

    buildTree(arr) {
        // sort array and remove duplicates
        const uniqueSortedArr = [...new Set(arr)].sort((a, b) => a - b);
        this.root = this.buildTreeHelper(uniqueSortedArr, 0, uniqueSortedArr.length - 1);
        return this.root;
    }

    insert(data) {
        const node = new Node(data);
        if (this.root === null) {
            this.root = node;
            return
        }
        let current = this.root;
        while (current.data !== data) {
            if(current.data > data) {
                if(current.left == null) {
                    current.left = node;
                } 
                current = current.left
            }
            else {
                if(current.right == null) {
                    current.right = node;
                }
                current = current.right;
            }
        }
    }


    deleteNode(node, data) {
        if(node === null) {
            return node;
        }   
        if(node.data == data) {
            // node with only one child or no child
            if(node.left === null) {
                return node.right;
            } else if(node.right === null) {
                return node.left;
            }
            // node with two children: get the inorder successor (smallest in the right subtree)
            let minNode = node.right;
            while(minNode.left !== null) {
                minNode = minNode.left;
            }
            // copy the inorder successor's content to this node
            node.data = minNode.data;
            // delete the inorder successor
            node.right = this.deleteNode(node.right, minNode.data);
            return node;
        }
    }

    deleteItem(data) {
        this.root = this.deleteNode(this.root, data);
    } 
    
    
    find(value) {
        let current = this.root;
        while (current !== null) {
            if(current.data == value) {
                return current
            }
            if(current.data > value) {
                current = current.left;
            } else {
                current = current.right;
            }
        }
    }

    levelOrderForEach(callback) {
        const current = this.root;
        if(current === null) {
            return;
        } 
        if(callback === null) {
            throw new Error('Callback function is required');
        }

        const queue = []
        queue.push(current);
        
        while(queue.length !== 0 ) {
            const node = queue.shift();
            callback(node);
            if(node.left !== null) {
                queue.push(node.left)
            }
            if(node.right !== null) {
                queue.push(node.right)
            }
            queue.pop();
        }
    }
    inOrderForEach(callback) {
        const current = this.root
        if(current === null) {
            return
        }
        if(typeof callback !== "function") {
            throw new Error('Callback function is required')
        }

        const stack = [current]

        while(stack.length > 0) {
            let current = stack.pop()

            if(current.left !== null) {
                stack.push(current.left)
            }
            callback(current)
            if(current.right !== null) {
                stack.push(current.right)
            }
        }
    }

    preOrderForEach(callback, current=this.root) {
    
        if(current === null) {
            return
        }
        if(typeof callback !== "function") {
            throw new Error('Callback function is required')
        }  
        callback(current);
        this.preOrderForEach(callback, current.left);
        this.preOrderForEach(callback, current.right);
        
    }

    postOrderForEach(callback, current = this.root) {
         
        if(current === null) {
            return 
        }
        if(typeof callback !== "function") {
            throw new Error('Callback function is required')
        }
        this.postOrderForEach(callback, current = this.root)
        this.postOrderForEach(callback, current = this.root)
        callback(current)
    }

    findNode(node, value){
        if(node === null) {
            return null
        }
        if(node.data === value){
            return node
        }
        return this.findNode(node.left, value) || this.findNode(node.right, value);
    }

    height(value) {
        const calHeight = (node) => {
            if(node === null) {
                return -1;
            }
            const rightHeight = calHeight(node.right);
            const leftHeight = calHeight(node.left)

            const maxHeight = 1+ Math.max(rightHeight, leftHeight)
            return maxHeight
        }

        const node = this.findNode(this.root, value)
        if(!node) return null

        return calHeight(node)
    }

    depth(value) {
        const calDepth = (node, value, depth) => {
            if(node === null){
                return -1;
            }
            if(node.data === value) {
                return depth
            }
            
            const leftDepth = calDepth(node.left, value, depth + 1);
            const rightDepth = calDepth(node.right, value, depth + 1);

            return Math.max(leftDepth, rightDepth);
        }

        return calDepth(this.root, value, 0)
    }

    isBalanced() {
        const checkBalance = (node) => {
            if(node === null) {
                return 0;
            }
            const leftHeight = checkBalance(node.left);
            const rightHeight = checkBalance(node.right);

            if(leftHeight === -1 || rightHeight === -1 || Math.abs(leftHeight - rightHeight) > 1) {
                return -1; // not balanced
            }
            return 1 + Math.max(leftHeight, rightHeight);
        }

        return checkBalance(this.root) !== -1;  
    }

    rebalance() {
        const inOrderNodes = [];
        
        const inOrderTraversal = (node) => {
            if(node === null) {
                return;
            }
            inOrderTraversal(node.left);
            inOrderNodes.push(node.data);
            inOrderTraversal(node.right);
        }

        inOrderTraversal(this.root);

        this.root = null; // Clear the current tree
        this.buildTree(inOrderNodes); // Rebuild the tree with sorted nodes
    }

}


const prettyPrint = (node, prefix = '', isLeft = true) => {
    if (node === null) {
      return;
    }
    if (node.right !== null) {
      prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    }
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
    if (node.left !== null) {
      prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }
  };


const tree = new BinaryTree();
tree.buildTree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 324, 90, 232, 454, 100, 464, 600, 454, 544, 543, 7454]);
tree.insert(100);
tree.insert(400);
tree.rebalance()
console.log(tree.isBalanced())
// tree.deleteItem(4);
// tree.preOrderForEach((node) => console.log(node.data));
// tree.inOrderForEach((node) => consolt);
const len = tree.height(8)
const deep = tree.depth(5)
console.log(deep)
prettyPrint(tree.root);