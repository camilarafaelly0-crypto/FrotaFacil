#include "ListaVeiculo.h"
#include <ctype.h>
#include <errno.h>
#include <limits.h>
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// Le uma linha inteira e descarta excesso, evitando residuos no buffer.
static int linha(const char *rotulo, char *buf, size_t n) {
    printf("%s", rotulo);
    if (!fgets(buf, n, stdin)) return 0;
    char *fim = strchr(buf, '\n');
    if (fim) { *fim = '\0'; return 1; }
    int c = getchar();
    if (c == '\n' || c == EOF) return 1;
    while (c != '\n' && c != EOF) c = getchar();
    puts("Entrada longa demais.");
    return 0;
}

static int le_int(const char *rotulo, int *out) {
    char buf[80], *fim;
    if (!linha(rotulo, buf, sizeof buf)) return 0;
    errno = 0;
    long valor = strtol(buf, &fim, 10);
    if (fim == buf || errno || valor < INT_MIN || valor > INT_MAX) return 0;
    while (isspace((unsigned char)*fim)) fim++;
    if (*fim) return 0;
    *out = (int)valor;
    return 1;
}

static int le_float(const char *rotulo, float *out) {
    char buf[80], *fim;
    if (!linha(rotulo, buf, sizeof buf)) return 0;
    errno = 0;
    float valor = strtof(buf, &fim);
    if (fim == buf || errno || !isfinite(valor) || valor < 0) return 0;
    while (isspace((unsigned char)*fim)) fim++;
    if (*fim) return 0;
    *out = valor;
    return 1;
}

static int le_status(char *out) {
    char buf[80], *p;
    if (!linha("Situacao (D/L/M): ", buf, sizeof buf)) return 0;
    p = buf;
    while (isspace((unsigned char)*p)) p++;
    char s = (char)toupper((unsigned char)*p);
    if (s != 'D' && s != 'L' && s != 'M') return 0;
    p++;
    while (isspace((unsigned char)*p)) p++;
    if (*p) return 0;
    *out = s;
    return 1;
}

static int le_veiculo(Veiculo *v) {
    return le_int("ID: ", &v->id_veiculo) && v->id_veiculo > 0 &&
           linha("Modelo (ate 39 bytes): ", v->modelo, sizeof v->modelo) &&
           v->modelo[strspn(v->modelo, " \t")] != '\0' &&
           le_float("Valor da diaria (use ponto): ", &v->valor_diaria) &&
           le_status(&v->situacao) &&
           le_int("Ano: ", &v->ano_fabricacao) &&
           v->ano_fabricacao > 0;
}

int main(void) {
    Lista *li = cria_lista();
    if (li == NULL) {
        fputs("Erro de alocacao.\n", stderr);
        return EXIT_FAILURE;
    }
    int op = -1;
    do {
        puts("\nFROTAFACIL | GRUPO 5");
        puts("1. Inserir | 2. Buscar | 3. Remover | 4. Imprimir");
        puts("5. Relatorio economico | 6. Alterar status | 0. Sair");
        if (!le_int("Opcao: ", &op)) {
            if (feof(stdin)) break;
            puts("Opcao invalida.");
            continue;
        }
        int pos, id;
        float teto;
        Veiculo v;
        switch (op) {
            case 1:
                if (lista_cheia(li)) { puts("Lista cheia."); break; }
                if (le_veiculo(&v) &&
                    le_int("Posicao (0 ate qtd, -1 para final): ", &pos) &&
                    insere_lista(li, pos, v))
                    puts("Veiculo inserido.");
                else puts("Entrada, ID ou posicao invalida.");
                break;
            case 2:
                if (le_int("ID: ", &id)) {
                    pos = busca_por_veiculo(li, id);
                    if (pos == -1) puts("Nao encontrado.");
                    else printf("Encontrado no indice %d: %s\n", pos,
                                li->dados[pos].modelo);
                }
                break;
            case 3:
                if (le_int("Indice para remover: ", &pos) &&
                    remove_lista(li, pos))
                    puts("Veiculo removido.");
                else puts("Remocao invalida.");
                break;
            case 4:
                printf("Quantidade: %d/%d\n", tamanho_lista(li), MAX);
                imprime_lista(li);
                break;
            case 5:
                if (le_float("Teto da diaria: ", &teto))
                    relatorio_frota_economica(li, teto);
                else puts("Valor invalido.");
                break;
            case 6:
                if (le_int("ID: ", &id) &&
                    (pos = busca_por_veiculo(li, id)) != -1 &&
                    le_status(&v.situacao)) {
                    li->dados[pos].situacao = v.situacao;
                    puts("Situacao atualizada.");
                } else puts("ID ou situacao invalida.");
                break;
            case 0: puts("Encerrando..."); break;
            default: puts("Opcao invalida.");
        }
    } while (op != 0);
    libera_lista(li);
    li = NULL;
    return EXIT_SUCCESS;
}
