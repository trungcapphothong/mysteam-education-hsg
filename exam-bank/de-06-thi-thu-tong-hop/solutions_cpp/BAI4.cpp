#include <algorithm>
#include <cstdio>
#include <fstream>
#include <functional>
#include <iostream>
#include <queue>
#include <utility>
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
    vector<vector<pair<int, long long>>> adj(n + 1);
    for (int i = 0; i < m; ++i) {
        int u, v;
        long long w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
    }

    const long long INF = (1LL << 62);
    vector<long long> dist(2 * (n + 1), INF);
    using P = pair<long long, int>;
    priority_queue<P, vector<P>, greater<P>> pq;
    dist[2] = 0;
    pq.push({0, 2});

    while (!pq.empty()) {
        auto [d, st] = pq.top();
        pq.pop();
        if (d > dist[st]) continue;
        int u = st >> 1;
        int used = st & 1;
        if (used == 0) {
            for (const auto& [v, w] : adj[u]) {
                int st0 = v << 1;
                if (d + w < dist[st0]) {
                    dist[st0] = d + w;
                    pq.push({dist[st0], st0});
                }
                int st1 = st0 | 1;
                if (d + (w >> 1) < dist[st1]) {
                    dist[st1] = d + (w >> 1);
                    pq.push({dist[st1], st1});
                }
            }
        } else {
            for (const auto& [v, w] : adj[u]) {
                int st1 = (v << 1) | 1;
                if (d + w < dist[st1]) {
                    dist[st1] = d + w;
                    pq.push({dist[st1], st1});
                }
            }
        }
    }

    long long ans = min(dist[n << 1], dist[(n << 1) | 1]);
    if (ans == INF) cout << -1 << '\n';
    else cout << ans << '\n';
    return 0;
}
