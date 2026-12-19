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
        features: ['properties', 'properties.color-interpolation-filters'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { color-interpolation-filters: linearRGB; }
      `,
      line: 1,
      column: 36,
      endLine: 1,
      endColumn: 45,
      message: messages.rejected(
        'properties.color-interpolation-filters.linearRGB',
        '"linearRGB" value specified as color-interpolation-filters',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-interpolation-filters',
        '',
      ),
    },
  ],
});
