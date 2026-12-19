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
        features: ['properties.border-inline'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-inline: currentColor;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.border-inline.currentColor',
        '"currentColor" value specified as border-inline',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline',
      ),
    },
  ],
});
