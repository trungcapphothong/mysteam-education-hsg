#include <algorithm>
#include <array>
#include <cstdio>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>

using namespace std;

struct Node {
    array<int, 26> ch{};
    int cnt = 0;
    int max_len = 0;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (ifstream("BAI5.INP").good()) {
        freopen("BAI5.INP", "r", stdin);
        freopen("BAI5.OUT", "w", stdout);
    }

    int n, q;
    if (!(cin >> n >> q)) return 0;

    vector<Node> trie;
    trie.reserve(300005);
    trie.push_back(Node{});

    for (int i = 0; i < n; ++i) {
        string w;
        cin >> w;
        int lw = (int)w.size();
        int u = 0;
        for (char c : w) {
            int b = c - 'a';
            if (trie[u].ch[b] == 0) {
                trie[u].ch[b] = (int)trie.size();
                trie.push_back(Node{});
            }
            u = trie[u].ch[b];
            trie[u].cnt++;
            trie[u].max_len = max(trie[u].max_len, lw);
        }
    }

    for (int i = 0; i < q; ++i) {
        string p;
        cin >> p;
        int u = 0;
        bool found = true;
        for (char c : p) {
            int b = c - 'a';
            if (trie[u].ch[b] == 0) {
                found = false;
                break;
            }
            u = trie[u].ch[b];
        }
        if (found) cout << trie[u].cnt << ' ' << trie[u].max_len << '\n';
        else cout << "0 0\n";
    }
    return 0;
}
