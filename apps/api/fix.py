import re
p = 'prisma/schema.prisma'
t = open(p, encoding='utf-8').read()
def repl(m):
    name = m.group(1)
    vals = m.group(2).split()
    return "enum " + name + " {\n  " + "\n  ".join(vals) + "\n}"
t = re.sub(r'enum (\w+) \{([^}]+)\}', repl, t)
open(p, 'w', encoding='utf-8').write(t)
print('fixed')