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
          box-shadow: 10px 5px 5px red, 60px -16px teal;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 48,
      message: messages.rejected(
        'properties.box-shadow.multiple_shadows',
        'Multiple shadows',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-shadow',
      ),
    },
  ],
});
