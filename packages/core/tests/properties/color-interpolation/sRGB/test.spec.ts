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
        features: ['properties', 'properties.color-interpolation'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { color-interpolation: sRGB; }
      `,
      line: 1,
      column: 28,
      endLine: 1,
      endColumn: 32,
      message: messages.rejected(
        'properties.color-interpolation.sRGB',
        '"sRGB" value specified as color-interpolation',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-interpolation',
        '',
      ),
    },
  ],
});
