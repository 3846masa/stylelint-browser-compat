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
        #id { background-image: url("x.png" referrer-policy()); }
      `,
      line: 1,
      column: 37,
      endLine: 1,
      endColumn: 54,
      message: messages.rejected(
        'types.url.referrer-policy',
        '"referrer-policy()" modifier for url()',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/url_function',
      ),
    },
  ],
});
