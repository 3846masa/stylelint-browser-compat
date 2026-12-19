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
        features: ['properties.position-area'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          position-area: span-self-block-start;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 39,
      message: messages.rejected(
        'properties.position-area.span-self-block-start',
        '"span-self-block-start" value specified as position-area',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area',
      ),
    },
  ],
});
