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
        features: ['properties.outline-color'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          outline-color: transparent;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.outline-color.transparent',
        '"transparent" value specified as outline-color',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-color',
      ),
    },
  ],
});
