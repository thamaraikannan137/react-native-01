import { Greet } from "@/components/Greet";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Button,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View
} from "react-native";

const sampleImage = require("../assets/images/android-icon-background.png");

export default function Index() {
  const [modalVisible, setModalVisible] = useState(false);
  return (
    <ScrollView>
      <StatusBar barStyle="dark-content" hidden={false} />
      <View style={styles.container}>
        <ActivityIndicator size="large" color="blue" animating={true} />
        <Button
          title="Alert"
          onPress={() =>
            Alert.alert("Invalid Data", "cobfir", [
              {
                text: "cancel",
                onPress: () => {
                  console.log("cancel pressed");
                },
              },
              {
                text: "Ok",
                onPress: () => {
                  console.log("ok pressed");
                },
              },
            ])
          }
        ></Button>
        <Greet name="billa"/>
        <Greet name="billa"/>
        <Greet name="billa"/>
        <Text>Gommal bila da</Text>
        <Button
          title="billa"
          color="red"
          onPress={() => {
            setModalVisible(true);
          }}
        />
        <Pressable
          onPress={() => {
            console.log("image clicked");
          }}
        >
          <Image
            source={sampleImage}
            style={{
              height: 300,
              width: 300,
            }}
          />
        </Pressable>
        <Modal
          visible={modalVisible}
          onRequestClose={() => {
            setModalVisible(false);
          }}
          animationType="slide"
          presentationStyle="pageSheet"
        >
          <View style={{ flex: 1, padding: 60, backgroundColor: "lightblue" }}>
            <Button title="clik me" onPress={() => setModalVisible(false)} />
          </View>
        </Modal>
        <Text>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Velit totam
          nemo adipisci vel. Illum ipsam eligendi perspiciatis ex natus officia
          consequuntur fugit! Reiciendis eius reprehenderit necessitatibus,
          vitae aliquam esse at in inventore fuga, cupiditate aperiam ducimus
          dicta officiis vel impedit similique repellendus autem voluptatibus
          rem qui dolore natus quis ea? Veniam dolorem reiciendis iure
          laudantium sunt quam recusandae iusto enim temporibus. Recusandae
          magni, quibusdam ipsa perspiciatis voluptates nobis officia sed veniam
          totam dolorem enim expedita, eaque mollitia nam distinctio? Cupiditate
          nemo nulla sapiente accusantium totam, facere tempore, sit doloribus
          aliquam doloremque quisquam. Nam enim voluptatum, necessitatibus
          distinctio architecto libero! Ea beatae ipsam amet totam
          exercitationem maxime quisquam facilis incidunt, laboriosam adipisci.
          A minus quis alias molestiae quisquam sed velit ab commodi at eos
          tenetur dolorum dolore quasi sunt, deleniti quaerat incidunt accusamus
          officia ipsum veniam, cum quae illo neque? Dignissimos nemo blanditiis
          ullam suscipit cumque eius excepturi, dolore autem modi perspiciatis,
          ducimus illo harum numquam maiores incidunt deserunt esse. Officia
          sint veniam, corrupti magnam veritatis odio laboriosam, placeat qui
          impedit dignissimos similique. Veniam, eveniet perferendis soluta
          maxime inventore ipsam molestias atque alias mollitia eaque numquam
          eum laudantium expedita voluptatibus eos illo accusantium tempore!
          Rerum nesciunt autem nihil. Iusto at quo vitae soluta obcaecati nam
          corporis nostrum modi? Fugit itaque incidunt ratione natus quibusdam,
          soluta non adipisci quaerat dignissimos rerum nihil? Quod molestias
          similique facere recusandae enim! Ullam quis omnis debitis ipsa?
          Inventore repellendus accusamus, dolores, asperiores eligendi dolorem
          dignissimos impedit magni magnam eum soluta. Odit perferendis nulla
          sequi ratione at suscipit voluptatem laborum? Harum exercitationem
          magni eos nostrum eum pariatur provident nobis laborum possimus animi
          illum facere, ea qui nemo esse, recusandae consequuntur corporis
          assumenda blanditiis veniam inventore adipisci. Libero reprehenderit
          nobis velit explicabo voluptatum ducimus asperiores doloremque natus
          iste debitis. Odio nobis placeat vel explicabo voluptate commodi,
          saepe consectetur? Sint eum possimus, dolor ipsa autem placeat labore
          minus nesciunt provident illum officiis aliquam molestiae eveniet esse
          voluptas molestias vero laborum nulla officia. Assumenda ullam dolore
          qui perspiciatis temporibus a in excepturi optio ea natus commodi
          voluptate et eaque quos, autem cumque? Aliquid, tenetur quidem unde
          aperiam illo obcaecati corrupti, maxime exercitationem libero fugit
          asperiores quisquam labore! Quae beatae quod harum aliquid voluptates
          praesentium quos ut voluptas repellendus cumque esse consequatur minus
          enim quas iste labore rem, adipisci ullam velit voluptatum possimus
          suscipit officia! Sapiente qui aliquid eum vel itaque numquam
          laboriosam minima repellat, rem porro doloribus quisquam placeat
          consequatur. Exercitationem, eaque, eos itaque officiis tempore animi
          nobis consequatur, cupiditate non esse eveniet quis! Suscipit,
          dolorem? Natus eaque, minima a itaque tempora quo accusantium
          blanditiis delectus omnis. Aspernatur ipsam ullam reprehenderit ipsum
          suscipit provident cupiditate repellendus aut. Dignissimos earum
          cupiditate distinctio illum iure, nostrum laudantium cumque enim,
          nihil magnam ea numquam facere rem dolorum sit accusamus possimus
          veniam odio quam repellat! Voluptates, rem aliquid. Sequi maxime
          soluta consequuntur expedita. Cum consequatur, pariatur voluptates
          vero, consequuntur quia eveniet placeat at natus magni quibusdam non
          reprehenderit nihil. Laudantium, iure possimus ab placeat labore
          cumque mollitia debitis quas eius molestiae consequatur veniam
          voluptatum?
        </Text>

        <Image
          source={{ uri: "https://picsum.photos/200" }}
          style={{ height: 300, width: 300 }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container :{ flex: 1, padding: 60, backgroundColor: "plum" }
})