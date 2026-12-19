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
        features: ['properties.ry'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          ry: auto;
        }
      `,
      line: 2,
      column: 7,
      endLine: 2,
      endColumn: 11,
      message: messages.rejected(
        'properties.ry.auto',
        '"auto" value specified as ry',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ry',
      ),
    },
  ],
});
