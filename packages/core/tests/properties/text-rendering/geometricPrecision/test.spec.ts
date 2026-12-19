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
        features: ['properties', 'properties.text-rendering'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { text-rendering: geometricPrecision; }
      `,
      line: 1,
      column: 23,
      endLine: 1,
      endColumn: 41,
      message: messages.rejected(
        'properties.text-rendering.geometricPrecision',
        '"geometricPrecision" value specified as text-rendering',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-rendering',
        '',
      ),
    },
  ],
});
