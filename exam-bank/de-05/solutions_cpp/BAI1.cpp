#include <cstdio>
#include <fstream>
#include <iostream>
#include <string>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (ifstream("BAI1.INP").good()) {
        freopen("BAI1.INP", "r", stdin);
        freopen("BAI1.OUT", "w", stdout);
    }

    int n, k;
    string s;
    if (!(cin >> n >> k >> s)) return 0;

    int freq[128] = {0};
    for (unsigned char c : s) freq[c]++;

    int best_code = 0, max_freq = -1;
    for (int c = 0; c < 128; ++c) {
        if (freq[c] > max_freq) {
            max_freq = freq[c];
            best_code = c;
        }
    }

    int distinct_k = 0;
    if (k <= 62 && k <= n) {
        int win[128] = {0};
        int distinct = 0;
        for (int i = 0; i < k; ++i) {
            unsigned char c = (unsigned char)s[i];
            if (win[c]++ == 0) distinct++;
        }
        if (distinct == k) distinct_k++;
        for (int i = k; i < n; ++i) {
            unsigned char cin_ch = (unsigned char)s[i];
            if (win[cin_ch]++ == 0) distinct++;
            unsigned char cout_ch = (unsigned char)s[i - k];
            if (--win[cout_ch] == 0) distinct--;
            if (distinct == k) distinct_k++;
        }
    }

    cout << (char)best_code << ' ' << max_freq << ' ' << distinct_k << '\n';
    return 0;
}
