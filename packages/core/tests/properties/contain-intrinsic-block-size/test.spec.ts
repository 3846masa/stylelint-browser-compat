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
        #id { contain-intrinsic-block-size: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 35,
      message: messages.rejected(
        'properties.contain-intrinsic-block-size',
        '"contain-intrinsic-block-size" property',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-block-size',
        '',
      ),
    },
  ],
});
