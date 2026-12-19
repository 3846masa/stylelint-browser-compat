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
        features: ['properties', 'properties.background-image'],
      },
      browserslist: 'opera 12.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { background-image: none; }
      `,
      line: 1,
      column: 25,
      endLine: 1,
      endColumn: 29,
      message: messages.rejected(
        'properties.background-image.none',
        '"none" value specified as background-image',
        'Opera 12.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-image',
        '',
      ),
    },
  ],
});
