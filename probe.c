int cr_fbinfer_probe(int value) {
    return value + 1219;
}

int cr_fbinfer_null_probe(int flag) {
    int *p = 0;
    if (flag) {
        return *p;
    }
    return 0;
}
