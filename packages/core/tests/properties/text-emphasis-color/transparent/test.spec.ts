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
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-emphasis-color: transparent;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.text-emphasis-color.transparent',
        '"transparent" value specified as text-emphasis-color',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-color',
      ),
    },
  ],
});
