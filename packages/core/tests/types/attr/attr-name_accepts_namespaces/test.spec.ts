/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['selectors.before'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id::before { content: attr(*|x); }
      `,
      line: 1,
      column: 30,
      endLine: 1,
      endColumn: 31,
      message: messages.rejected(
        'types.attr.attr-name_accepts_namespaces',
        'namespaced attribute name for attr()',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/attr#namespaces',
      ),
    },
  ],
});
