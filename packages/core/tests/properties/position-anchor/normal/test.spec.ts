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
        features: ['properties.position-anchor'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          position-anchor: normal;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.position-anchor.normal',
        '"normal" value specified as position-anchor',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-anchor',
      ),
    },
  ],
});
