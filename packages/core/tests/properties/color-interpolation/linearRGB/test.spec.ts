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
        features: ['properties.color-interpolation'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          color-interpolation: linearRGB;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.color-interpolation.linearRGB',
        '"linearRGB" value specified as color-interpolation',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-interpolation',
      ),
    },
  ],
});
