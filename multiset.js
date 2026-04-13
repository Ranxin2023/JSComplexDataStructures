class AVLNode {
    constructor(val) {
        this.val = val;
        this.count = 1;
        this.height = 1;
        this.left = null;
        this.right = null;
    }
}

class MultiSet {
    constructor() {
        this.root = null;
        this.count = 0;
    }

    insert(val) { 
        this.root = this._insert(this.root, val); 
        this.count+=1
    }

    erase(val) { this.root = this._erase(this.root, val); 
        this.count-=1
    }
    size(){
        return this.count
    }
    begin() {
        let node = this.root;
        while (node.left) node = node.left;
        return node.val;
    }

    _height(node) { return node ? node.height : 0; }

    _updateHeight(node) {
        node.height = 1 + Math.max(this._height(node.left), this._height(node.right));
    }

    _bf(node) { return this._height(node.left) - this._height(node.right); }

    _rotateRight(y) {
        const x = y.left, T = x.right;
        x.right = y; y.left = T;
        this._updateHeight(y); this._updateHeight(x);
        return x;
    }

    _rotateLeft(x) {
        const y = x.right, T = y.left;
        y.left = x; x.right = T;
        this._updateHeight(x); this._updateHeight(y);
        return y;
    }

    _balance(node) {
        this._updateHeight(node);
        const bf = this._bf(node);
        if (bf > 1) {
            if (this._bf(node.left) < 0) node.left = this._rotateLeft(node.left);
            return this._rotateRight(node);
        }
        if (bf < -1) {
            if (this._bf(node.right) > 0) node.right = this._rotateRight(node.right);
            return this._rotateLeft(node);
        }
        return node;
    }

    _insert(node, val) {
        if (!node) return new AVLNode(val);
        if (val === node.val) { node.count++; return node; }
        else if (val < node.val) node.left = this._insert(node.left, val);
        else node.right = this._insert(node.right, val);
        return this._balance(node);
    }

    _erase(node, val) {
        if (!node) return null;
        if (val < node.val) node.left = this._erase(node.left, val);
        else if (val > node.val) node.right = this._erase(node.right, val);
        else {
            if (node.count > 1) { node.count--; return node; }
            if (!node.left) return node.right;
            if (!node.right) return node.left;
            let successor = node.right;
            while (successor.left) successor = successor.left;
            node.val = successor.val;
            node.count = successor.count;
            successor.count = 1;
            node.right = this._erase(node.right, successor.val);
        }
        return this._balance(node);
    }
}

module.exports=MultiSet