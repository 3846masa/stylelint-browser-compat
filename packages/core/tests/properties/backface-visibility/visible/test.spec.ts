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
        features: ['properties.backface-visibility'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          backface-visibility: visible;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.backface-visibility.visible',
        '"visible" value specified as backface-visibility',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backface-visibility',
      ),
    },
  ],
});
