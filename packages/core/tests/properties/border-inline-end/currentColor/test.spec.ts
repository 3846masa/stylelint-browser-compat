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
        features: ['properties.border-inline-end'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-inline-end: currentColor;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.border-inline-end.currentColor',
        '"currentColor" value specified as border-inline-end',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end',
      ),
    },
  ],
});
