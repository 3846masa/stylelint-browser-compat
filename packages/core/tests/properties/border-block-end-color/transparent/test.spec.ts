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
        features: ['properties.border-block-end-color'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-block-end-color: transparent;
        }
      `,
      line: 2,
      column: 27,
      endLine: 2,
      endColumn: 38,
      message: messages.rejected(
        'properties.border-block-end-color.transparent',
        '"transparent" value specified as border-block-end-color',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-end-color',
      ),
    },
  ],
});
