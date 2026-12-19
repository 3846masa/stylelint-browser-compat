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
        #id { contain-intrinsic-height: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 31,
      message: messages.rejected(
        'properties.contain-intrinsic-height',
        '"contain-intrinsic-height" property',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-height',
        '',
      ),
    },
  ],
});
