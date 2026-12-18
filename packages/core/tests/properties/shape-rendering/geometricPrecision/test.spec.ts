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
        features: ['properties.shape-rendering'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          shape-rendering: geometricPrecision;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 38,
      message: messages.rejected(
        'properties.shape-rendering.geometricPrecision',
        '"geometricPrecision" value specified as shape-rendering',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-rendering',
      ),
    },
  ],
});
