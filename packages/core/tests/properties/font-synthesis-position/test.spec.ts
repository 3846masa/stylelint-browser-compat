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
        features: ['properties'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { font-synthesis-position: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 30,
      message: messages.rejected(
        'properties.font-synthesis-position',
        '"font-synthesis-position" property',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-position',
        '',
      ),
    },
  ],
});
