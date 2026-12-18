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
        features: ['properties.border-block-color'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-block-color: transparent;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.border-block-color.transparent',
        '"transparent" value specified as border-block-color',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-color',
      ),
    },
  ],
});
