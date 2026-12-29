#include <algorithm>
#include <cstdio>
#include <fstream>
#include <iostream>
#include <numeric>
#include <vector>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (ifstream("BAI5.INP").good()) {
        freopen("BAI5.INP", "r", stdin);
        freopen("BAI5.OUT", "w", stdout);
    }

    int n, q;
    if (!(cin >> n >> q)) return 0;
    vector<int> parent(n + 1), sz(n + 1, 1);
    iota(parent.begin(), parent.end(), 0);

    auto find_root = [&](int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };

    while (q--) {
        int t;
        cin >> t;
        if (t == 1) {
            int u, v;
            cin >> u >> v;
            int ru = find_root(u), rv = find_root(v);
            if (ru != rv) {
                if (sz[ru] < sz[rv]) swap(ru, rv);
                parent[rv] = ru;
                sz[ru] += sz[rv];
            }
        } else if (t == 2) {
            int u, v;
            cin >> u >> v;
            cout << (find_root(u) == find_root(v) ? "YES\n" : "NO\n");
        } else {
            int u;
            cin >> u;
            cout << sz[find_root(u)] << '\n';
        }
    }
    return 0;
}
