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
        features: ['properties.accent-color'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          accent-color: currentColor;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.accent-color.currentColor',
        '"currentColor" value specified as accent-color',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/accent-color',
      ),
    },
  ],
});
