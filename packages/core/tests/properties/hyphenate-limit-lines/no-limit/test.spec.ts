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
        features: ['properties.hyphenate-limit-lines'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          hyphenate-limit-lines: no-limit;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.hyphenate-limit-lines.no-limit',
        '"no-limit" value specified as hyphenate-limit-lines',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphenate-limit-lines',
      ),
    },
  ],
});
