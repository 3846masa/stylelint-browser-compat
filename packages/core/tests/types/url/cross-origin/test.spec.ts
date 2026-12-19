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
        features: ['types.url'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { background-image: url("x.png" cross-origin()); }
      `,
      line: 1,
      column: 37,
      endLine: 1,
      endColumn: 51,
      message: messages.rejected(
        'types.url.cross-origin',
        '"cross-origin()" modifier for url()',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/url_function',
      ),
    },
  ],
});
