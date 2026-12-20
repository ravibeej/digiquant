// Safe Mathematical Expression Parser (AST-based, Zero eval(), Zero Function constructor)

type TokenType = 'NUMBER' | 'OP' | 'LPAREN' | 'RPAREN' | 'FUNC' | 'COMMA' | 'EOF';

interface Token {
  type: TokenType;
  value: string | number;
}

export class SafeMathParser {
  private static tokenize(expr: string): Token[] {
    const tokens: Token[] = [];
    let i = 0;
    const clean = expr.replace(/\s+/g, '').replace(/×/g, '*').replace(/÷/g, '/');

    while (i < clean.length) {
      const ch = clean[i];

      if (/[0-9.]/.test(ch)) {
        let numStr = '';
        while (i < clean.length && /[0-9.]/.test(clean[i])) {
          numStr += clean[i];
          i++;
        }
        tokens.push({ type: 'NUMBER', value: parseFloat(numStr) });
        continue;
      }

      if (/[a-zA-Z]/.test(ch)) {
        let ident = '';
        while (i < clean.length && /[a-zA-Z0-9_]/.test(clean[i])) {
          ident += clean[i];
          i++;
        }
        tokens.push({ type: 'FUNC', value: ident.toLowerCase() });
        continue;
      }

      if (['+', '-', '*', '/', '^', '%'].includes(ch)) {
        tokens.push({ type: 'OP', value: ch });
        i++;
        continue;
      }

      if (ch === '(') {
        tokens.push({ type: 'LPAREN', value: '(' });
        i++;
        continue;
      }

      if (ch === ')') {
        tokens.push({ type: 'RPAREN', value: ')' });
        i++;
        continue;
      }

      if (ch === ',') {
        tokens.push({ type: 'COMMA', value: ',' });
        i++;
        continue;
      }

      // Ignore or skip unsupported characters
      i++;
    }

    tokens.push({ type: 'EOF', value: '' });
    return tokens;
  }

  public static evaluate(expr: string): { success: boolean; value: number; error?: string } {
    try {
      if (!expr || !expr.trim()) return { success: true, value: 0 };
      const tokens = this.tokenize(expr);
      let pos = 0;

      const peek = (): Token => tokens[pos] || { type: 'EOF', value: '' };
      const consume = (): Token => tokens[pos++];

      const parsePrimary = (): number => {
        const token = peek();

        if (token.type === 'OP' && token.value === '-') {
          consume();
          return -parsePrimary();
        }
        if (token.type === 'OP' && token.value === '+') {
          consume();
          return parsePrimary();
        }

        if (token.type === 'NUMBER') {
          consume();
          return Number(token.value);
        }

        if (token.type === 'FUNC') {
          const fnName = String(token.value);
          consume();
          if (peek().type === 'LPAREN') {
            consume();
            const args: number[] = [];
            if (peek().type !== 'RPAREN') {
              args.push(parseExpression());
              while (peek().type === 'COMMA') {
                consume();
                args.push(parseExpression());
              }
            }
            if (peek().type === 'RPAREN') consume();
            return executeFunction(fnName, args);
          }
          return getConstant(fnName);
        }

        if (token.type === 'LPAREN') {
          consume();
          const val = parseExpression();
          if (peek().type === 'RPAREN') consume();
          return val;
        }

        return 0;
      };

      const parseFactor = (): number => {
        let val = parsePrimary();
        while (peek().type === 'OP' && peek().value === '^') {
          consume();
          const rhs = parsePrimary();
          val = Math.pow(val, rhs);
        }
        return val;
      };

      const parseTerm = (): number => {
        let val = parseFactor();
        while (peek().type === 'OP' && (peek().value === '*' || peek().value === '/' || peek().value === '%')) {
          const op = consume().value;
          const rhs = parseFactor();
          if (op === '*') val *= rhs;
          else if (op === '/') {
            if (rhs === 0) return 0; // safe division by zero
            val /= rhs;
          } else if (op === '%') {
            if (rhs === 0) return 0;
            val %= rhs;
          }
        }
        return val;
      };

      const parseExpression = (): number => {
        let val = parseTerm();
        while (peek().type === 'OP' && (peek().value === '+' || peek().value === '-')) {
          const op = consume().value;
          const rhs = parseTerm();
          if (op === '+') val += rhs;
          else if (op === '-') val -= rhs;
        }
        return val;
      };

      const executeFunction = (name: string, args: number[]): number => {
        const a = args[0] || 0;
        const b = args[1] || 0;
        switch (name) {
          case 'sin': return Math.sin(a);
          case 'cos': return Math.cos(a);
          case 'tan': return Math.tan(a);
          case 'asin': return Math.asin(a);
          case 'acos': return Math.acos(a);
          case 'atan': return Math.atan(a);
          case 'sqrt': return a < 0 ? 0 : Math.sqrt(a);
          case 'cbrt': return Math.cbrt(a);
          case 'abs': return Math.abs(a);
          case 'log':
          case 'ln': return a <= 0 ? 0 : Math.log(a);
          case 'log10': return a <= 0 ? 0 : Math.log10(a);
          case 'exp': return Math.exp(a);
          case 'round': return Math.round(a);
          case 'floor': return Math.floor(a);
          case 'ceil': return Math.ceil(a);
          case 'pow': return Math.pow(a, b);
          case 'max': return Math.max(...args);
          case 'min': return Math.min(...args);
          default: return a;
        }
      };

      const getConstant = (name: string): number => {
        switch (name) {
          case 'pi': return Math.PI;
          case 'e': return Math.E;
          default: return 0;
        }
      };

      const result = parseExpression();
      if (isNaN(result) || !isFinite(result)) {
        return { success: true, value: 0 };
      }
      return { success: true, value: result };
    } catch (err: any) {
      return { success: false, value: 0, error: err?.message || 'Invalid expression' };
    }
  }
}
