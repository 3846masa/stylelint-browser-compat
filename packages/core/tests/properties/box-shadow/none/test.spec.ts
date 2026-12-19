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
        features: ['properties.box-shadow'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          box-shadow: none;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.box-shadow.none',
        '"none" value specified as box-shadow',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-shadow',
      ),
    },
  ],
});
