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
        features: ['properties.min-height'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          min-height: anchor-size;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.min-height.anchor-size',
        '"anchor-size" value specified as min-height',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-height',
      ),
    },
  ],
});
