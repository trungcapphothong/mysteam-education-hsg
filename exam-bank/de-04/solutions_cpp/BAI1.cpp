#include <cstdio>
#include <fstream>
#include <iostream>

using namespace std;

static unsigned long long mod_pow(unsigned long long a, unsigned long long b, unsigned long long m) {
    if (m == 1) return 0;
    unsigned long long res = 1 % m;
    a %= m;
    while (b > 0) {
        if (b & 1ULL) res = (res * a) % m;
        a = (a * a) % m;
        b >>= 1ULL;
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (ifstream("BAI1.INP").good()) {
        freopen("BAI1.INP", "r", stdin);
        freopen("BAI1.OUT", "w", stdout);
    }

    int q;
    if (!(cin >> q)) return 0;
    while (q--) {
        unsigned long long a, b, m;
        cin >> a >> b >> m;
        cout << mod_pow(a, b, m) << '\n';
    }
    return 0;
}
