#include <algorithm>
#include <cstdio>
#include <fstream>
#include <iostream>
#include <vector>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (ifstream("BAI5.INP").good()) {
        freopen("BAI5.INP", "r", stdin);
        freopen("BAI5.OUT", "w", stdout);
    }

    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];

    vector<long long> vals = a;
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    int m = (int)vals.size();

    vector<int> bit(m + 1, 0);
    long long inv = 0;
    for (int idx = 0; idx < n; ++idx) {
        int r = (int)(lower_bound(vals.begin(), vals.end(), a[idx]) - vals.begin()) + 1;
        int le = 0;
        for (int i = r; i > 0; i -= i & -i) le += bit[i];
        inv += (idx - le);
        for (int i = r; i <= m; i += i & -i) bit[i]++;
    }

    cout << inv << '\n';
    return 0;
}
