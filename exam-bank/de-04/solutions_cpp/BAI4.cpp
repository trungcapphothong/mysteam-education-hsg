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

    int n, m;
    if (!(cin >> n >> m)) return 0;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; ++i) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    vector<int> color(n + 1, -1);
    queue<int> q;
    int max_group = 0;

    for (int i = 1; i <= n; ++i) {
        if (color[i] == -1) {
            color[i] = 0;
            q.push(i);
            int cnt[2] = {1, 0};
            while (!q.empty()) {
                int u = q.front();
                q.pop();
                int nc = 1 - color[u];
                for (int v : adj[u]) {
                    if (color[v] == -1) {
                        color[v] = nc;
                        cnt[nc]++;
                        q.push(v);
                    } else if (color[v] == color[u]) {
                        cout << "NO\n";
                        return 0;
                    }
                }
            }
            max_group += max(cnt[0], cnt[1]);
        }
    }

    cout << "YES\n" << max_group << '\n';
    return 0;
}
