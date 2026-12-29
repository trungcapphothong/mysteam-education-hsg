#include <algorithm>
#include <cstdio>
#include <fstream>
#include <iostream>
#include <numeric>
#include <tuple>
#include <vector>

using namespace std;

struct DSU {
    vector<int> parent, sz;
    explicit DSU(int n) : parent(n + 1), sz(n + 1, 1) {
        iota(parent.begin(), parent.end(), 0);
    }
    int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
    bool unite(int a, int b) {
        a = find(a);
        b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) swap(a, b);
        parent[b] = a;
        sz[a] += sz[b];
        return true;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (ifstream("BAI4.INP").good()) {
        freopen("BAI4.INP", "r", stdin);
        freopen("BAI4.OUT", "w", stdout);
    }

    int n, m;
    if (!(cin >> n >> m)) return 0;
    if (n == 1) {
        cout << "0 0\n";
        return 0;
    }

    vector<tuple<long long, int, int>> edges(m);
    for (int i = 0; i < m; ++i) {
        int u, v;
        long long w;
        cin >> u >> v >> w;
        edges[i] = {w, u, v};
    }

    sort(edges.begin(), edges.end());
    DSU dsu(n);
    long long total_cost = 0, max_edge = 0;
    int picked = 0;
    for (const auto& [w, u, v] : edges) {
        if (dsu.unite(u, v)) {
            total_cost += w;
            max_edge = w;
            if (++picked == n - 1) break;
        }
    }

    if (picked < n - 1) {
        cout << -1 << '\n';
    } else {
        cout << total_cost << ' ' << max_edge << '\n';
    }
    return 0;
}
