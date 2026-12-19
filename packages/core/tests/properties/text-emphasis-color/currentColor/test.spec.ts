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
        features: ['properties.text-emphasis-color'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-emphasis-color: currentColor;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'properties.text-emphasis-color.currentColor',
        '"currentColor" value specified as text-emphasis-color',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-color',
      ),
    },
  ],
});
