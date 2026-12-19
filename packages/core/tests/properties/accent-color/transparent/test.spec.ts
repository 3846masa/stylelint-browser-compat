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
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          accent-color: transparent;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.accent-color.transparent',
        '"transparent" value specified as accent-color',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/accent-color',
      ),
    },
  ],
});
