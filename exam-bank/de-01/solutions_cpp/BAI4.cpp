#include <algorithm>
#include <cstdio>
#include <fstream>
#include <iostream>
#include <queue>
#include <vector>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (ifstream("BAI4.INP").good()) {
        freopen("BAI4.INP", "r", stdin);
        freopen("BAI4.OUT", "w", stdout);
    }

    int n, m, s, t;
    if (!(cin >> n >> m >> s >> t)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; ++i) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    vector<unsigned char> vis(n + 1, 0);
    queue<int> q;
    int comp_cnt = 0, max_sz = 0;
    for (int i = 1; i <= n; ++i) {
        if (!vis[i]) {
            ++comp_cnt;
            vis[i] = 1;
            q.push(i);
            int sz = 0;
            while (!q.empty()) {
                int u = q.front();
                q.pop();
                ++sz;
                for (int nxt : adj[u]) {
                    if (!vis[nxt]) {
                        vis[nxt] = 1;
                        q.push(nxt);
                    }
                }
            }
            max_sz = max(max_sz, sz);
        }
    }

    vector<int> dist(n + 1, -1);
    dist[s] = 0;
    q.push(s);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        if (u == t) break;
        for (int nxt : adj[u]) {
            if (dist[nxt] == -1) {
                dist[nxt] = dist[u] + 1;
                q.push(nxt);
            }
        }
    }

    cout << comp_cnt << ' ' << max_sz << ' ' << dist[t] << '\n';
    return 0;
}
