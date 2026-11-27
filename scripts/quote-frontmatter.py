"""Quote title/description in article frontmatter so colons never break the YAML."""
import pathlib, re, sys
for p in pathlib.Path(sys.argv[1]).rglob('*.md'):
    s = p.read_text(encoding='utf-8')
    def q(m):
        v = m.group(2).strip()
        if v.startswith('"'):
            return m.group(0)
        return f'{m.group(1)}: "{v.replace(chr(34), chr(92) + chr(34))}"'
    s2 = re.sub(r'^(title|description): (.*)$', q, s, count=2, flags=re.M)
    if s2 != s:
        p.write_text(s2, encoding='utf-8')
