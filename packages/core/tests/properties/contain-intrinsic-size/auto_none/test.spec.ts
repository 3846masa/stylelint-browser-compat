/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.contain-intrinsic-size'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          contain-intrinsic-size: auto none;
        }
      `,
      line: 2,
      column: 27,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'properties.contain-intrinsic-size.auto_none',
        '"auto none" value for contain-intrinsic-size',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-size',
      ),
    },
    {
      code: stripIndent`
        #id {
          contain-intrinsic-size: auto none;
        }
      `,
      line: 2,
      column: 32,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'properties.contain-intrinsic-size.none',
        '"none" value specified as contain-intrinsic-size',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-size',
      ),
    },
  ],
});
