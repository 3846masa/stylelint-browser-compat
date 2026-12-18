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
        features: ['properties.border-inline-end-color'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-inline-end-color: currentColor;
        }
      `,
      line: 2,
      column: 28,
      endLine: 2,
      endColumn: 40,
      message: messages.rejected(
        'properties.border-inline-end-color.currentColor',
        '"currentColor" value specified as border-inline-end-color',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end-color',
      ),
    },
  ],
});
