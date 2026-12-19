import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.font'] }, browserslist: 'op_mob 12.1' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font: small-caption(1px);
        }
      `,
      column: 9,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font.small-caption',
        '"small-caption()" function specified as font',
        'Opera Android 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font',
      ),
    },
  ],
});
