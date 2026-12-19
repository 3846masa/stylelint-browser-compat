import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.object-view-box'] }, browserslist: 'chrome 103' }],
  reject: [
    {
      code: stripIndent`
        #id {
          object-view-box: none(1px);
        }
      `,
      column: 20,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.object-view-box.none',
        '"none()" function specified as object-view-box',
        'Chrome 103',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-view-box',
      ),
    },
  ],
});
