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
        features: ['types.anchor-size'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { margin-top: anchor-size(--x top); }
      `,
      line: 1,
      column: 19,
      endLine: 1,
      endColumn: 39,
      message: messages.rejected(
        'types.anchor-size.inset_margin',
        'anchor-size() in inset or margin',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/anchor-size',
      ),
    },
  ],
});
